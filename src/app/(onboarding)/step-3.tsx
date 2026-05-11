import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingThirdStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-3.png")}
      title="Connect with a Like-minded Community"
      description="Join a group of individuals dedicated to personal growth and mutual accountability."
      nextRoute="/(onboarding)/step-4"
    />
  );
}
