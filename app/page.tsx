import { redirect } from "next/navigation";
import { fetchTableData } from "./api/service";
import { log } from "console";

export default async function Home() {

  const testTableId = 2;

  const tableIdFromQr = 'bc89d736-a8e8-4a31-a992-51b5e49063ad';
  const tableData = await fetchTableData();

  log(tableData);

  //tableData.find(item => (item.token === tableIdFromQr) ? item.table_id : null);

  

  redirect(`/order/${testTableId}`);

  
  
}
