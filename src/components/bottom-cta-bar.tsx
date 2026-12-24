import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';

interface BottomCtaBarProps {
  lead: string;
  actionLabel: string;
  onAction: () => void | Promise<void>;
}

/**
 * One call-to-action pinned to the bottom of the viewport while the page scrolls.
 *
 * It is `position: sticky` as the last child of the page column, not `fixed`: it
 * floats over content while scrolling but settles into its own slot at the end,
 * so the last section is never hidden behind it and no spacer is needed.
 */
export function BottomCtaBar({ lead, actionLabel, onAction }: BottomCtaBarProps) {
  return (
    <Card
      padding={3}
      elevation="high"
      style={{
        position: 'sticky',
        bottom: 'calc(var(--spacing-3) + env(safe-area-inset-bottom, 0px))',
        zIndex: 1,
      }}
    >
      <HStack justify="between" align="center" gap={3}>
        <Text weight="semibold" style={{ minWidth: 0 }} aria-live="polite">
          {lead}
        </Text>
        <Button
          variant="primary"
          label={actionLabel}
          clickAction={onAction}
          style={{ flexShrink: 0 }}
        />
      </HStack>
    </Card>
  );
}
