interface PhoneMockupProps {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
}

export default function PhoneMockup({
  children,
  className = "",
  screenClassName = "",
}: PhoneMockupProps) {
  return (
    <div className={`device-frame w-[260px] ${className}`}>
      <div
        className={`device-screen ${screenClassName}`}
        style={{ aspectRatio: "9 / 19.5" }}
      >
        <div className="device-notch" />
        <div className="h-full w-full">{children}</div>
      </div>
    </div>
  );
}
