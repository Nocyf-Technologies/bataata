import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingSecondStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-2.png")}
      title="You're not alone on this journey"
      description="Join Accountability Groups of peers who check in, encourage, and keep you honest."
      nextRoute="/(onboarding)/step-3"
    />
  );
}
