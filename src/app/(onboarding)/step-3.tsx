import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export default function OnboardingThirdStep() {
  return (
    <OnboardingScreen
      imageSource={require("../../../assets/images/onboarding/onboarding-screen-3.png")}
      title="Turn meetings into action"
      description="AI-powered recording, transcription, and summaries. Save 5+ hours weekly"
      nextRoute="/(onboarding)/step-4"
    />
  );
}
