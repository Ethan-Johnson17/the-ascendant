import { useEffect, useState } from 'react';
import { useAuth } from '../../app/AuthProvider.tsx';
import { useGame } from '../../app/GameProvider.tsx';
import { attributeIds, type AttributeId } from '../../engine/character/attributes.ts';
import { attributePoints, type MasteryStage } from '../../engine/character/attributeGrowth.ts';

/**
 * The player's attribute points from every competency in every campaign (GAME_DESIGN.md
 * "Attribute sub-skills and growth"), for showing progress toward the next score. Null while
 * loading, in the sample, or if it can't be read (tiles then show the score alone).
 */
export function useAttributePoints(): Record<AttributeId, number> | null {
  const { client } = useAuth();
  const { isSample, player } = useGame();
  const [points, setPoints] = useState<Record<AttributeId, number> | null>(null);
  const totalXp = player.character?.totalXp ?? 0;

  useEffect(() => {
    let live = true;
    if (!client || isSample) {
      setPoints(null);
      return;
    }
    void (async () => {
      const progress = await client.from('competency_progress').select('competency_id, mastery_stage');
      if (!live || progress.error) return;
      const ids = [...new Set((progress.data ?? []).map((r) => r.competency_id as string))];
      const defs = ids.length ? await client.from('competency_definitions').select('id, attribute').in('id', ids) : { data: [], error: null };
      if (!live || defs.error) return;
      const attributeOf = new Map((defs.data ?? []).map((d) => [d.id as string, d.attribute as string] as const));
      const standings = (progress.data ?? []).flatMap((r) => {
        const a = attributeOf.get(r.competency_id as string);
        const stage = Number(r.mastery_stage);
        return a && (attributeIds as readonly string[]).includes(a) && stage >= 1 && stage <= 6 ? [{ attribute: a as AttributeId, masteryStage: stage as MasteryStage }] : [];
      });
      setPoints(attributePoints(standings));
    })();
    return () => {
      live = false;
    };
    // Reload when XP changes: stages only rise alongside recorded progress.
  }, [client, isSample, totalXp]);

  return points;
}
