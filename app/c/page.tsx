import { CompanyShortlistView } from "@/components/company/CompanyShortlistView";
import { getCompanyShortlistPageData } from "@/components/company/data";

export default function CompanyPage() {
  const data = getCompanyShortlistPageData();

  return <CompanyShortlistView {...data} />;
}
