import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingFinalStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-4.png")}
      title="Every dimension of life matters"
      description="Track goals across Spiritual, Educational, Physical, Social, Emotional, and Economic growth"
      nextRoute="/(auth)/login"
      isLastStep={true}
    />
  );
}
