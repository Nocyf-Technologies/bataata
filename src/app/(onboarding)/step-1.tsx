import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingFirstStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-1.png")}
      title="Become the Person you were meant to be"
      description="Structured goal-setting powered by community and AI accountability"
      nextRoute="/(onboarding)/step-2"
    />
  );
}
