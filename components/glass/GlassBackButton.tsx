import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useAppTheme } from "@/lib/theme";
import { GlassIconButton } from "./GlassIconButton";

interface GlassBackButtonProps {
  /** Custom onPress handler. If not provided, navigates back using router.back() */
  onPress?: () => void;
}

/**
 * A glass-effect back button with a chevron icon.
 * Navigates back by default, or calls custom onPress if provided.
 */
export function GlassBackButton({ onPress }: GlassBackButtonProps = {}) {
  const router = useRouter();
  const { colors } = useAppTheme();

  const handleBack = () => {
    if (onPress) {
      onPress();
    } else {
      router.back();
    }
  };

  return (
    <GlassIconButton
      onPress={handleBack}
      icon={<Ionicons name="chevron-back" size={20} color={colors.onSurface} />}
    />
  );
}
