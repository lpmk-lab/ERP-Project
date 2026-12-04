using System;
using System.Collections.Generic;
using System.Drawing;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using DevExpress.Spreadsheet;
using DevExpress.Spreadsheet.Export;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstItem
{
    public partial class pageItemExcelImport : System.Web.UI.Page
    {
        string HeaderText = "No | Item Code | Item Name | Item Category | UOM 1 | UOM 2 | Base UOM | Remark";

        string FilePath
        {
            get { return Session["FilePath"] == null ? String.Empty : Session["FilePath"].ToString(); }
            set { Session["FilePath"] = value; }
        }

        protected void Page_PreInit(object sender, EventArgs e)
        {
            //if (HttpContext.Current.Session["main_portal"] != null && HttpContext.Current.Session["main_portal"].ToString() == "csit")
            //{                
            this.MasterPageFile = "~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master";
            //}
            //if (!IsPostBack)
            //{

            //    FilePath = String.Empty;

            //}
        }


        protected void Page_Load(object sender, EventArgs e)
        {
            lbl_error_message.Text = "";
            if (Page.IsPostBack == false)
            {
                lbl_excel_column_format.Text = HeaderText;
            }
            if (Request.QueryString["cid"] == null)
                hf_company_id.Value = "";
            else
                hf_company_id.Value = Request.QueryString["cid"];
            refresh_view_stage();
        }

        void refresh_view_stage()
        {
            div_upload_panel.Visible = (hf_stage.Value == "upload");
            div_excel_panel.Visible = (hf_stage.Value == "excel");
        }

        string validate_header_format(string header_string)
        {
            string result = "success";
            string a = header_string.ToLower().Replace("~", " | ");
            string b = HeaderText.ToLower();
            if (header_string.ToLower().Replace("~", " | ") != HeaderText.ToLower())
            {
                result = "Import Imcompleted.Your Excel Format is not same with Sample Excel Format";
            }
            return result;
        }
        protected void btn_import_ServerClick(object sender, EventArgs e)
        {

            lbl_error_message.Text = "";
            string import_result = "";
            //if (hf_company_id.Value == "")
            //{
            //    lbl_error_message.Text = "Require company info. Please check with admin";
            //    return;
            //}


            Worksheet ws = mySpreadSheet.Document.Worksheets[0];
            CellRange usedRange = ws.GetUsedRange();

            string all_excel_data = "";
            for (int i = 0; i < usedRange.RowCount; i++)
            {
                bool isRowEmpty = true;
                string rowValue = "";
                bool isHeader = false; if (i == 0) { isHeader = true; }
                if (isHeader == true)
                {
                    for (int j = 0; j < usedRange.ColumnCount; j++)
                    {
                        Cell currentCell = usedRange[i, j];
                        if (rowValue != "" && !currentCell.Value.IsEmpty) rowValue = rowValue + "~";



                        if (!currentCell.Value.IsEmpty)
                        {
                            isRowEmpty = false;
                            // numeric values  
                            if (currentCell.Value.IsNumeric && !currentCell.Value.IsDateTime)
                            {
                                double numericValue = currentCell.Value.NumericValue;
                                rowValue = rowValue + numericValue.ToString("N2");
                            }
                            // date time values  
                            else if (currentCell.Value.IsDateTime)
                            {
                                DateTime dtValue = currentCell.Value.DateTimeValue;
                                rowValue = rowValue + dtValue.ToString("dd/MM/yyyy hh:mm");
                            }
                            // date time values  
                            else
                            {
                                string textValue = currentCell.Value.TextValue;
                                rowValue = rowValue + textValue;
                            }
                        }
                    }
                }
                else if (isHeader == false)
                {
                    for (int j = 0; j < usedRange.ColumnCount; j++)
                    {

                        if (rowValue != "") rowValue = rowValue + "~";


                        Cell currentCell = usedRange[i, j];
                        if (!currentCell.Value.IsEmpty)
                        {
                            isRowEmpty = false;
                            // numeric values  
                            if (currentCell.Value.IsNumeric && !currentCell.Value.IsDateTime)
                            {
                                double numericValue = currentCell.Value.NumericValue;
                                rowValue = rowValue + numericValue.ToString();
                            }
                            // date time values  
                            else if (currentCell.Value.IsDateTime)
                            {
                                DateTime dtValue = currentCell.Value.DateTimeValue;
                                rowValue = rowValue + dtValue.ToString("dd/MM/yyyy HH:mm:ss");
                            }
                            // date time values  
                            else
                            {
                                string textValue = currentCell.Value.TextValue;
                                rowValue = rowValue + textValue;
                            }
                        }
                    }
                }

                if (isHeader)
                {
                    isHeader = false;
                    string header_result = validate_header_format(rowValue);
                    if (header_result != "success")
                    {
                        lbl_error_message.Text = header_result;
                        return;
                    }
                }
                else if (isRowEmpty == false && isHeader == false)
                {//data row

                    if (all_excel_data != "") all_excel_data = all_excel_data + "^";
                    all_excel_data = all_excel_data + rowValue;

                }
            }
            ServiceReference_EMRExcelImport.WebService_MstExcelImportSoapClient sr = new ServiceReference_EMRExcelImport.WebService_MstExcelImportSoapClient();

            import_result = sr.Do_Attendance_Excel_Import(all_excel_data, hf_company_id.Value, "1");

            if (import_result.Contains("Error"))
            {

                //    lbl_error_message.ForeColor = Color.Red;
                //    lbl_error_message.Text = "Import Imcompleted.Your Excel Format is not same with Sample Excel Format";
                lbl_error_message.ForeColor = Color.Red;
                lbl_error_message.Text = import_result;            
            }
            else
            {
                lbl_error_message.ForeColor = Color.SeaGreen;
                lbl_error_message.Text = "Import completed.";
                lbl_log.Text = import_result;
            }
          
        }

        protected void ASPxUploadControl1_FileUploadComplete(object sender, DevExpress.Web.FileUploadCompleteEventArgs e)
        {
            FilePath = Page.MapPath("~/App_Data/WorkDirectory/") + e.UploadedFile.FileName;
            lbl_excel_file_error.Text = "";
            e.UploadedFile.SaveAs(FilePath);
            e.CallbackData = e.UploadedFile.FileName;
        }

        protected void btn_open_excel_ServerClick(object sender, EventArgs e)
        {
            if (!String.IsNullOrEmpty(FilePath))
            {
                hf_stage.Value = "excel";
                refresh_view_stage();
                mySpreadSheet.Document.LoadDocument(FilePath);
                lbl_excel_file_error.Text = "";
            }
            else
            {
                lbl_excel_file_error.Text = "Please choose the excel file first.";
                lbl_error_message.ForeColor = Color.Red;
            }
            div_excel_panel.Attributes.Add("style", "display:block");
        }

        protected void btn_upload_view_ServerClick(object sender, EventArgs e)
        {
            hf_stage.Value = "upload";
            refresh_view_stage();
            FilePath = String.Empty;
        }

        //string validate_header_format(string header_string)
        //{
        //    string result = "success";
        //    string a = header_string.ToLower().Replace("~", " | ");
        //    string b = HeaderText.ToLower();
        //    if (header_string.ToLower().Replace("~", " | ") != HeaderText.ToLower())
        //    {
        //        result = "Excel row 0 must be header and column title must be '" + HeaderText + "'. Please fix and upload again.";
        //    }
        //    return result;
        //}
    }
}