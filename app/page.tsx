import { EdulingoPortalShell } from "@/components/portal/EdulingoPortalShell";
import { EDULINGO_SEED_BUNDLE } from "@/data/seed-curriculum";

export default function HomePage() {
  return (
    <EdulingoPortalShell
      levels={EDULINGO_SEED_BUNDLE.levels}
      subjects={EDULINGO_SEED_BUNDLE.subjects}
      units={EDULINGO_SEED_BUNDLE.units}
      lessons={EDULINGO_SEED_BUNDLE.lessons}
      questions={EDULINGO_SEED_BUNDLE.questions}
    />
  );
}
