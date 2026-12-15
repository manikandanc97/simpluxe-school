import { cn } from "cn";

interface SchoolIllustrationProps {
  className?: string;
}

export function SchoolIllustration({ className }: SchoolIllustrationProps) {
  return (
    <div
      role="img"
      aria-label="Illustration of a school building above a laptop dashboard skeleton surrounded by student, educator, family, and administrator role icons"
      className={cn(
        "relative aspect-[560/400] w-full max-w-[560px] overflow-hidden select-none",
        className,
      )}
    >
      <div className="absolute inset-[82.75%_12.32%_10.75%_12.32%]">
        <img
          src="/images/landing/ground.svg"
          alt=""
          className="absolute inset-0 block size-full max-w-none"
        />
      </div>

      <div className="absolute inset-[15.5%_24.46%_41.5%_24.46%]">
        <div className="absolute inset-[0_0_-0.44%_0]">
          <img
            src="/images/landing/school-building.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="absolute inset-[42.25%_16.61%_15%_16.61%]">
        <div className="absolute inset-[0_-0.2%_-0.44%_-0.2%]">
          <img
            src="/images/landing/laptop.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="absolute inset-[21.5%_78.57%_63%_10.54%]">
        <div className="absolute inset-[-1.21%_0_0_-1.23%]">
          <img
            src="/images/landing/student-role.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="absolute inset-[22.5%_10%_62%_79.11%]">
        <div className="absolute inset-[-1.21%_0_0_-1.23%]">
          <img
            src="/images/landing/educator-role.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="absolute inset-[58.25%_82.68%_26.25%_6.43%]">
        <div className="absolute inset-[-1.21%_0_0_-1.23%]">
          <img
            src="/images/landing/family-role.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="absolute inset-[59%_6.43%_25.5%_82.68%]">
        <div className="absolute inset-[-1.21%_0_0_-1.23%]">
          <img
            src="/images/landing/administrator-role.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>
    </div>
  );
}
