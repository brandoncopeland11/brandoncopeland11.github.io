import { mountPage } from "../app/mountPage.jsx";
import { CaseStudyLayout } from "../components/case-study/CaseStudyLayout.jsx";
import { AddToListContent } from "../pages/case-studies/AddToListContent.jsx";

mountPage(
  <CaseStudyLayout>
    <AddToListContent />
  </CaseStudyLayout>
);
