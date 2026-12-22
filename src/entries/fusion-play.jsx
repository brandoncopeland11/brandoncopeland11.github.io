import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { FusionPlayContent } from "../pages/case-studies/FusionPlayContent.jsx";

mountPage(
  <CaseStudyLayout>
    <FusionPlayContent />
  </CaseStudyLayout>
);
