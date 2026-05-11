import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingFinalStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-4.png")}
      title="Ready to Start Your Journey?"
      description="You're all set! Begin your transformation today and achieve the goals you've always dreamed of."
      nextRoute="/(auth)/login"
      isLastStep={true}
    />
  );
}
