import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { FlyerSwipingContent } from "../pages/case-studies/FlyerSwipingContent.jsx";

mountPage(
  <CaseStudyLayout>
    <FlyerSwipingContent />
  </CaseStudyLayout>
);
