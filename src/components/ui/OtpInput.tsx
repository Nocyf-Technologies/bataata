import React, { useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from "react-native";
import { Colors } from "@/theme";

interface OtpInputProps {
  code: string[];
  setCode: (code: string[]) => void;
}

export const OtpInput: React.FC<OtpInputProps> = ({ code, setCode }) => {
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    // Handle multi-digit input (paste or autofill)
    if (text.length > 1) {
      const pasteCode = text.slice(0, 4).split("");
      const newCode = [...code];
      pasteCode.forEach((digit, i) => {
        if (i < 4) newCode[i] = digit;
      });
      setCode(newCode);
      // Focus the last filled input or the next one
      const focusIndex = Math.min(pasteCode.length, 3);
      inputs.current[focusIndex]?.focus();
      return;
    }

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Move to next input if text is entered
    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputGroup}>
        <View style={[styles.inputBase, code[0] && styles.filled]}>
          <TextInput
            ref={(ref) => {
              inputs.current[0] = ref;
            }}
            style={styles.input}
            maxLength={4} // Allow pasting the full code here
            keyboardType="number-pad"
            onChangeText={(text) => handleChange(text, 0)}
            onKeyPress={(e) => handleKeyPress(e, 0)}
            value={code[0]}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
          />
        </View>
        <View style={[styles.inputBase, code[1] && styles.filled]}>
          <TextInput
            ref={(ref) => {
              inputs.current[1] = ref;
            }}
            style={styles.input}
            maxLength={1}
            keyboardType="number-pad"
            onChangeText={(text) => handleChange(text, 1)}
            onKeyPress={(e) => handleKeyPress(e, 1)}
            value={code[1]}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
          />
        </View>
      </View>

      <Text style={styles.hyphen}>-</Text>

      <View style={styles.inputGroup}>
        <View style={[styles.inputBase, code[2] && styles.filled]}>
          <TextInput
            ref={(ref) => {
              inputs.current[2] = ref;
            }}
            style={styles.input}
            maxLength={1}
            keyboardType="number-pad"
            onChangeText={(text) => handleChange(text, 2)}
            onKeyPress={(e) => handleKeyPress(e, 2)}
            value={code[2]}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
          />
        </View>
        <View style={[styles.inputBase, code[3] && styles.filled]}>
          <TextInput
            ref={(ref) => {
              inputs.current[3] = ref;
            }}
            style={styles.input}
            maxLength={1}
            keyboardType="number-pad"
            onChangeText={(text) => handleChange(text, 3)}
            onKeyPress={(e) => handleKeyPress(e, 3)}
            value={code[3]}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  inputGroup: {
    flexDirection: "row",
    gap: 6,
  },
  inputBase: {
    width: 56,
    height: 64,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  filled: {
    borderColor: Colors.primary,
  },
  input: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.gray[900],
    textAlign: "center",
    width: "100%",
    height: "100%",
  },
  hyphen: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.gray[300],
    marginHorizontal: 4,
  },
});
