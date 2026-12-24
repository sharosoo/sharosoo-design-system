import { Badge } from '@astryxdesign/core/Badge';
import { HStack } from '@astryxdesign/core/HStack';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

interface ScorePositionBarProps {
  /** 0–100. */
  value: number;
  markerLabel: string;
  label: string;
}

/**
 * A 0–100 track with a marker above the current value. The marker shifts left by
 * the same percentage it sits at, so it stays inside the track at both ends.
 */
export function ScorePositionBar({ value, markerLabel, label }: ScorePositionBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <VStack gap={1.5}>
      <div style={{ position: 'relative', height: 'var(--size-element-sm)' }}>
        <span
          style={{
            position: 'absolute',
            bottom: 0,
            left: `${pct}%`,
            transform: `translateX(-${pct}%)`,
            whiteSpace: 'nowrap',
          }}
        >
          <Badge variant="neutral" label={markerLabel} />
        </span>
      </div>
      <ProgressBar label={label} isLabelHidden value={pct} max={100} />
      <HStack justify="between">
        <Text type="supporting" size="xsm">
          0
        </Text>
        <Text type="supporting" size="xsm">
          100
        </Text>
      </HStack>
    </VStack>
  );
}
