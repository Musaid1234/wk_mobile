import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING } from '../../../assets/styles/globals';

type StepperProps = {
  currentStep: number;
  totalSteps: number;
  onStepPress?: (step: number) => void;
};

const Stepper = ({ currentStep, totalSteps, onStepPress }: StepperProps) => {

  const handleStepPress = (stepIndex: number) => {
    if (onStepPress && stepIndex + 1 < currentStep) {
      onStepPress(stepIndex + 1);
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => handleStepPress(index)}
          disabled={index + 1 >= currentStep}
          activeOpacity={index + 1 < currentStep ? 0.7 : 1}
        >
          <View
            style={[
              styles.step,
              index + 1 < currentStep ? styles.pastStep : 
              (index + 1 === currentStep ? styles.activeStep : styles.inactiveStep),
            ]}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: SPACING.md,
    marginLeft : 15,
    gap: SPACING.sm,
  },
  step: {
    width: 60,
    height: 6,
    borderRadius: 2,
  },
  activeStep: {
    backgroundColor: COLORS.secondaryLight,
  },
  pastStep: {
    backgroundColor: COLORS.secondary,
  },
  inactiveStep: {
    backgroundColor: COLORS.lightGray,
  },
});

export default Stepper;