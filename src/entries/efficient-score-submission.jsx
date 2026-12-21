import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { ScoreSubmissionContent } from "../pages/case-studies/ScoreSubmissionContent.jsx";

mountPage(
  <CaseStudyLayout>
    <ScoreSubmissionContent />
  </CaseStudyLayout>
);
