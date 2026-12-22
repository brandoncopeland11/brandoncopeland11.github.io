import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { ExploringLeaguesContent } from "../pages/case-studies/ExploringLeaguesContent.jsx";

mountPage(
  <CaseStudyLayout>
    <ExploringLeaguesContent />
  </CaseStudyLayout>
);
