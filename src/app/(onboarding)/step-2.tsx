import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingSecondStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-2.png")}
      title="Track your Progress with Ease"
      description="Stay on top of your goals with our intuitive tracking tools and real-time insights."
      nextRoute="/(onboarding)/step-3"
    />
  );
}
