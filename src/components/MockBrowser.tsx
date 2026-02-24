type MockBrowserProps = {
  children: React.ReactNode;
  width?: number;
  height?: number;
};

export const MockBrowser: React.FC<MockBrowserProps> = ({
  children,
  width = 1100,
  height = 620,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
        backgroundColor: "#fff",
        border: "1px solid #e0e0e0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  );
};
