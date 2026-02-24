#!/bin/bash
# Extract Instagram Reels / TikTok / Shorts for Remotion reconstruction
# Usage: extract-reels.sh <url> [output_dir] [fps]
# Output: playbooks/{slug}/ with video, frames, audio, transcript

set -e

# Load env from project root or home
for envfile in ".env" "$HOME/.env" "$HOME/Projects/lucas-notes/.env"; do
    if [ -f "$envfile" ]; then
        source "$envfile"
        break
    fi
done

HIKER_API_KEY="${HIKER_API_KEY:-}"

if [ -z "$HIKER_API_KEY" ]; then
    echo "Warning: HIKER_API_KEY not set, will use yt-dlp only"
fi

URL="$1"
OUTPUT_DIR="${2:-playbooks/reels_extract}"
FPS="${3:-2}"

if [ -z "$URL" ]; then
    echo "Usage: $0 <reels_url> [output_dir] [fps]"
    echo "Example: $0 'https://www.instagram.com/reel/ABC123/' playbooks/topic_ABC123 2"
    exit 1
fi

# Extract shortcode from URL
SHORTCODE=""
if [[ "$URL" =~ /reel/([A-Za-z0-9_-]+) ]]; then
    SHORTCODE="${BASH_REMATCH[1]}"
elif [[ "$URL" =~ /p/([A-Za-z0-9_-]+) ]]; then
    SHORTCODE="${BASH_REMATCH[1]}"
fi

echo "=== Reels Extractor (for Remotion reconstruction) ==="
echo "URL: $URL"
echo "Shortcode: $SHORTCODE"
echo "Output: $OUTPUT_DIR"
echo "FPS: $FPS"

mkdir -p "$OUTPUT_DIR/frames"

# Save original dir for relative paths
ORIG_DIR="$(pwd)"
cd "$OUTPUT_DIR"

# Step 1: Fetch metadata via HikerAPI
echo -e "\n[1/6] Fetching metadata via HikerAPI..."
if [ -n "$SHORTCODE" ] && [ -n "$HIKER_API_KEY" ]; then
    curl -s -H "x-access-key: $HIKER_API_KEY" \
        "https://api.hikerapi.com/v2/media/by/shortcode?shortcode=$SHORTCODE" > hiker_response.json

    if grep -q '"error"' hiker_response.json 2>/dev/null; then
        echo "HikerAPI error, falling back to yt-dlp only"
        rm -f hiker_response.json
    else
        python3 << 'PYEOF'
import json, sys

try:
    with open('hiker_response.json', 'r') as f:
        data = json.load(f)

    media = data if 'id' in data else data.get('data', {})
    owner = media.get('owner', {})

    metadata = {
        'id': media.get('id'),
        'shortcode': media.get('shortcode'),
        'author': owner.get('username'),
        'author_name': owner.get('full_name'),
        'caption': media.get('caption', {}).get('text', '') if isinstance(media.get('caption'), dict) else media.get('caption', ''),
        'likes': media.get('like_count', 0),
        'comments': media.get('comment_count', 0),
        'views': media.get('play_count', media.get('video_view_count', 0)),
        'duration': media.get('video_duration', 0),
        'taken_at': media.get('taken_at'),
        'video_url': media.get('video_url'),
    }

    with open('metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)

    print(f"Author: @{metadata['author']}")
    print(f"Likes: {metadata['likes']:,} | Comments: {metadata['comments']:,} | Views: {metadata['views']:,}")
    print(f"Duration: {metadata['duration']}s")

    if metadata['video_url']:
        with open('video_url.txt', 'w') as f:
            f.write(metadata['video_url'])
        print("Video URL found via API")
except Exception as e:
    print(f"Metadata extraction error: {e}")
    sys.exit(1)
PYEOF
    fi
else
    echo "Skipping HikerAPI (no shortcode or no API key)"
fi

# Step 2: Download video
echo -e "\n[2/6] Downloading video..."
if [ -f video_url.txt ]; then
    VIDEO_URL=$(cat video_url.txt)
    echo "Using HikerAPI video URL..."
    curl -L -o video.mp4 "$VIDEO_URL" 2>/dev/null
else
    echo "Using yt-dlp..."
    yt-dlp "$URL" -o "video.%(ext)s" --no-playlist 2>&1 | tail -3

    VIDEO_FILE=$(ls video.* 2>/dev/null | head -1)
    if [ -z "$VIDEO_FILE" ]; then
        echo "Error: Download failed"
        exit 1
    fi
    if [ "$VIDEO_FILE" != "video.mp4" ]; then
        mv "$VIDEO_FILE" video.mp4 2>/dev/null || true
    fi
fi

if [ ! -f video.mp4 ]; then
    echo "Error: No video file"
    exit 1
fi

VIDEO_SIZE=$(ls -lh video.mp4 | awk '{print $5}')
echo "Downloaded: $VIDEO_SIZE"

DURATION=$(ffprobe -v quiet -show_entries format=duration -of csv=p=0 video.mp4 | cut -d. -f1)
RESOLUTION=$(ffprobe -v quiet -select_streams v:0 -show_entries stream=width,height -of csv=p=0 video.mp4)
REAL_FPS=$(ffprobe -v quiet -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 video.mp4)
echo "Duration: ${DURATION}s | Resolution: ${RESOLUTION} | FPS: ${REAL_FPS}"

# Step 3: Extract frames
echo -e "\n[3/6] Extracting frames @ ${FPS} fps..."
ffmpeg -i video.mp4 -vf "fps=$FPS" frames/frame_%03d.jpg -y 2>/dev/null
FRAME_COUNT=$(ls frames/*.jpg 2>/dev/null | wc -l | tr -d ' ')
echo "Extracted: $FRAME_COUNT frames"

# Step 4: Extract audio
echo -e "\n[4/6] Extracting audio..."
ffmpeg -i video.mp4 -vn -acodec pcm_s16le -ar 16000 -ac 1 audio.wav -y 2>/dev/null
echo "Audio extracted"

# Step 5: Transcribe
echo -e "\n[5/6] Transcribing..."
if [ -n "$GROQ_API_KEY" ]; then
    echo "Using Groq Whisper..."
    curl -s https://api.groq.com/openai/v1/audio/transcriptions \
        -H "Authorization: Bearer $GROQ_API_KEY" \
        -F file="@audio.wav" \
        -F model="whisper-large-v3" \
        -F response_format="verbose_json" > transcript.json

    if grep -q '"error"' transcript.json 2>/dev/null; then
        echo "Groq error"
        cat transcript.json
    else
        python3 << 'PYEOF'
import json
try:
    with open('transcript.json', 'r') as f:
        data = json.load(f)

    with open('transcript.txt', 'w') as f:
        if 'segments' in data:
            for seg in data['segments']:
                start = seg['start']
                mins = int(start) // 60
                secs = start % 60
                f.write(f"[{mins:02d}:{secs:05.2f}] {seg['text'].strip()}\n")
            print(f"Transcript: {len(data['segments'])} segments")
        else:
            f.write(data.get('text', ''))
            print("Transcript: plain text")
except Exception as e:
    print(f"Transcription error: {e}")
PYEOF
    fi
elif [ -n "$OPENAI_API_KEY" ]; then
    echo "Using OpenAI Whisper..."
    curl -s https://api.openai.com/v1/audio/transcriptions \
        -H "Authorization: Bearer $OPENAI_API_KEY" \
        -F file="@audio.wav" \
        -F model="whisper-1" \
        -F response_format="verbose_json" > transcript.json
else
    echo "Skipping (no GROQ_API_KEY or OPENAI_API_KEY)"
fi

# Step 6: Cleanup
echo -e "\n[6/6] Cleaning up..."
rm -f hiker_response.json video_url.txt transcript.json 2>/dev/null

# Summary
echo -e "\n=== Done ==="
echo "Output: $OUTPUT_DIR"
echo ""
echo "Files:"
ls -lh | grep -v "^d" | grep -v "^total" | awk '{print "  " $9 " (" $5 ")"}'
echo ""
echo "Frames: $FRAME_COUNT @ ${FPS} fps"
echo "Duration: ${DURATION}s | Resolution: ${RESOLUTION}"
echo "Frame timestamp: (frame_num - 1) / $FPS = seconds"
echo ""
echo "Next: Claude will analyze frames → generate PLAYBOOK.md → reconstruct with video-director"
