import React from 'react';
import { Text, TextProps } from 'react-native';

/**
 * Drop-in replacement for React Native's <Text> that always uses DM Sans.
 * fontWeight variants are mapped to the correct loaded font face.
 */
export function StyledText({ style, ...props }: TextProps) {
    const flatStyle = Array.isArray(style)
        ? Object.assign({}, ...style.map(s => s ?? {}))
        : style ?? {};

    const weight = (flatStyle as any).fontWeight ?? 'normal';

    let fontFamily = 'DMSans_400Regular';
    if (weight === 'bold' || weight === '700' || weight === '800' || weight === '900') {
        fontFamily = 'DMSans_700Bold';
    } else if (weight === '600' || weight === 'semibold') {
        fontFamily = 'DMSans_600SemiBold';
    } else if (weight === '500' || weight === 'medium') {
        fontFamily = 'DMSans_500Medium';
    }

    return (
        <Text
            {...props}
            style={[style, { fontFamily, fontWeight: undefined }]}
        />
    );
}
