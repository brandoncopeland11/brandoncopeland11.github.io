import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { CollectionAdsContent } from "../pages/case-studies/CollectionAdsContent.jsx";

mountPage(
  <CaseStudyLayout>
    <CollectionAdsContent />
  </CaseStudyLayout>
);
