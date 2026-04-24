import { useState } from "react";

function useStepper(totalSteps) {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => {
    setCurrentStep((step) => Math.min(step + 1, totalSteps - 1));
  };

  const goBack = () => {
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  return {
    currentStep,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === totalSteps - 1,
    goNext,
    goBack,
    setCurrentStep,
  };
}

export default useStepper;
