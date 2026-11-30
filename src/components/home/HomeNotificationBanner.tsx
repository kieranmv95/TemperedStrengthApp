import { SmallChevron } from '@/src/components/ds';
import { elevation, radius, space, typography } from '@/src/constants/tokens';
import type { HomeRemoteNotificationBanner } from '@/src/services/sanityAppConfig';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type HomeNotificationBannerProps = {
  banner: HomeRemoteNotificationBanner;
  onPressCta: () => void;
};

/**
 * Sanity announcement on Home. Copy on the left, chevron on the right, and
 * the CTA on its own line under the description. Every colour comes from the CMS.
 */
export function HomeNotificationBanner({
  banner,
  onPressCta,
}: HomeNotificationBannerProps) {
  const hasCta = banner.ctaText.length > 0 && banner.ctaUrl.length > 0;
  const content = (
    <>
      <View style={styles.header}>
        <View style={styles.copy}>
          {banner.title.length > 0 ? (
            <Text style={[styles.title, { color: banner.titleColor }]}>
              {banner.title}
            </Text>
          ) : null}
          {banner.body.length > 0 ? (
            <Text
              style={[styles.description, { color: banner.descriptionColor }]}
            >
              {banner.body}
            </Text>
          ) : null}
        </View>
        {hasCta ? <SmallChevron color={banner.titleColor} /> : null}
      </View>
      {hasCta ? (
        <View style={[styles.badge, { backgroundColor: banner.ctaColor }]}>
          <Text
            style={[styles.badgeText, { color: banner.ctaTextColor }]}
            numberOfLines={2}
          >
            {banner.ctaText}
          </Text>
        </View>
      ) : null}
    </>
  );

  const surface = {
    backgroundColor: banner.bgColor,
    borderColor: banner.borderColor,
  };

  if (!hasCta) {
    return <View style={[styles.card, surface]}>{content}</View>;
  }

  const label = [banner.title, banner.body, banner.ctaText]
    .filter((part) => part.length > 0)
    .join(', ');

  return (
    <Pressable
      onPress={onPressCta}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.card, surface, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...elevation.raised,
    gap: space.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: space.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  copy: {
    flex: 1,
    minWidth: 0,
    gap: space.xxs,
  },
  title: {
    ...typography.headline,
  },
  description: {
    ...typography.callout,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: space.xs,
    paddingVertical: space.xxs,
    borderRadius: radius.sm,
  },
  badgeText: {
    ...typography.captionStrong,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
