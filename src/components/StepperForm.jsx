import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import FormController from "./FormController";
import useStepper from "../hooks/useStepper";
import {
  defaultValues,
  registerSchema,
  registrationSteps,
  roleOptions,
} from "../schemas/registerSchema";
import { registerUser } from "../lib/api";

function StepperForm() {
  const methods = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues,
    mode: "onTouched",
  });
  const { currentStep, isFirstStep, isLastStep, goBack, goNext } = useStepper(
    registrationSteps.length,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const profileImage = useWatch({
    control: methods.control,
    name: "profileImage",
  });
  const currentConfig = registrationSteps[currentStep];

  const handleNext = async () => {
    const isStepValid = await methods.trigger(currentConfig.fields);

    if (isStepValid) {
      goNext();
    }
  };

  const handleSubmit = methods.handleSubmit(async (data) => {
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      await registerUser({
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        password: data.password,
        confirmPassword: data.confirmPassword,
        profileImage: data.profileImage?.name ?? null,
        role: data.role,
        termsAccepted: data.termsAccepted,
      });

      methods.reset(defaultValues);
      setSubmitMessage("Registration successful.");
    } catch (error) {
      setSubmitMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <FormProvider {...methods}>
        <section className="w-full max-w-lg rounded-[2rem] border border-slate-200/70 bg-white/85 p-6 shadow-lg backdrop-blur">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-4">
              {currentStep === 0 && (
                <>
                  <FormController
                    name="fullName"
                    type="text"
                    label="Full Name"
                    placeholder="Enter your full name"
                  />
                  <FormController
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                  />
                  <FormController
                    name="phoneNumber"
                    type="number"
                    label="Phone Number"
                    placeholder="Enter your phone number"
                  />
                </>
              )}

              {currentStep === 1 && (
                <>
                  <FormController
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Create a password"
                  />
                  <FormController
                    name="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    placeholder="Repeat your password"
                  />
                </>
              )}

              {currentStep === 2 && (
                <>
                  <FormController
                    name="profileImage"
                    type="file"
                    label="Profile Image"
                    accept="image/png,image/jpeg"
                  />
                  {profileImage ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                      <span className="font-medium text-slate-900">
                        {profileImage.name}
                      </span>
                    </div>
                  ) : null}
                  <FormController
                    name="role"
                    type="select"
                    label="Role"
                    placeholder="Choose a role"
                    options={roleOptions}
                  />
                  <FormController
                    name="termsAccepted"
                    type="checkbox"
                    label="I agree to the terms and conditions."
                  />
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={isFirstStep || isSubmitting}
                className="rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Back
              </button>

              {isLastStep ? (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-blue-500 px-4 py-2 font-medium text-white transition hover:bg-blue-600"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="rounded-lg bg-blue-500 px-4 py-2 font-medium text-white transition hover:bg-blue-600"
                >
                  Next
                </button>
              )}
            </div>

            {submitMessage ? (
              <p className="text-sm text-slate-600">{submitMessage}</p>
            ) : null}
          </form>
        </section>
      </FormProvider>
    </div>
  );
}

export default StepperForm;
