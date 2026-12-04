<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageHistorySearch.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageHistorySearch" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        div#lookup_patient_name {
            margin-bottom: 8px;
            /* width: 72px; */
            margin-left: -10px;
            margin-right: -10px;
        }

        .btnAvsearch {
            width: 65px;
            margin-left: 13px;
            margin-right: 13px;
        }

        .col-md-1.padding {
            text-align: right;
        }

        .col-md-2.uom {
            width: 16.33333333%;
            float: left;
        }

        .col-md-1.padding {
            text-align: right;
            width: 8.33333333%;
            float: left;
        }

        .col-md-3.ItemFrame {
            width: 30%;
            float: left;
        }

        .factuurTitel {
            font-weight: bold;
            font-size: 15px;
            color: #194197;
        }

        .data {
            padding-left: 5%;
        }
        img#img_smart {
    width: 180px;
}
        .invoice-text {
    margin-top: 28px;
}
        @media print {
            body {
                -webkit-print-color-adjust: exact;
            }

            .factuurTitel {
                font-weight: bold;
                font-size: 15px;
                color: #194197 !important;
            }   /*@page {
                margin: 0;
            }*/
        }

  
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <%--   Start:: Patient Search Panel--%>

    <div id="popup_patient_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="patient_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="PatientNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_patient_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_patient_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_patient_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                 <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_patient_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_patientSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Patient Search Panel--%>

    <!--Page content-->
    <!--===================================================-->
    <div id="page-content">
        <div class="row">
            <div class="col-md-9">

                <div class="panel">
                    <div class="panel-body">


                        <div class="invoice-masthead">
                            <div class="invoice-text">
                                <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight: bold">Patient History</h3>
                            </div>
                            <div class="invoice-brand" style="white-space: nowrap">

                                <div class="col-sm-2 invoice-logo">
                                    <img src='<%= ResolveUrl("../../../img/platform/SMART-Logo-v3.jpg")%>' id="img_smart">
                                </div>

                            </div>
                        </div>

                        <div class="invoice-bill row">
                            <div class="col-sm-6 text-xs-center">
                                <address>
                                    <strong class="text-main">Patient Name :&nbsp;</strong>
                                    <span id="patient_name"></span>
                                    <br>
                                    <strong class="text-main">Patient No :&nbsp; </strong>
                                    <span id="patient_no"></span>
                                    <br>
                                    <strong class="text-main">MRD Type :&nbsp; </strong>
                                    <span id="mrd_type"></span>
                                </address>
                            </div>
                            <div class="col-sm-6 text-xs-center">
                                <table class="invoice-details">
                                    <tbody>
                                        <tr>
                                            <td class="text-main text-bold">Address </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class=" text-info text-bold"><span id="address_no"></span></td>
                                        </tr>

                                        <tr>
                                            <td class="text-main text-bold">Contact</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td><span id="contact"></span></td>
                                        </tr>

                                        <tr>
                                            <td class="text-main text-bold">Register Date</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td><span id="reg_date"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-lg-12 table-responsive">
                                <table style="display: none">
                                    <tbody id="template_row">

                                        <tr class="data">
                                            <td class="view_visit ">
                                                <span class="factuurTitel">Visit No : <span class="factuurTitel">[VisitNo]</span></span>

                                            </td>
                                        </tr>

                                        <tr>
                                            <td id="vs" class="view_vital_sign" style="display: none">
                                                <strong>Vital Sign </strong>
                                                <small><span>[VitalSign]</span></small>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td id="td" class="view_tonodata" style="display: none">
                                                <strong>Tono Data </strong>
                                                <small><span>[TonoData]</span></small>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td id="cm" class="view_complaint" style="display: none">
                                                <strong>Chief Complaints </strong>
                                                <small><span>[Complaints]</span></small>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td id="dc" style="display: none" class="view_doccom">
                                                <strong>Doctor Comments</strong>
                                                <small><span>[DoctorComments]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="medical" style="display: none" class="view_medical">
                                                <strong>Medical Treatment</strong>
                                                <small><span>[MedicationTreatment]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="pex" class="view_exam" style="display: none">
                                                <strong>Phyisical Exams</strong>
                                                <small><span>[PhysicalExams]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="prog" class="view_progress" style="display: none">
                                                <strong>Progress Note</strong>
                                                <small><span>[ProgressNotes]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="fh" class="view_famhis" style="display: none">
                                                <strong>Family Histories</strong>
                                                <small><span>[FamilyHistories]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="sh" class="view_socialhis" style="display: none">
                                                <strong>Social Histories</strong>
                                                <small><span>[SocialHistories]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="diag" class="view_diagnosis" style="display: none">
                                                <strong>Diagnosis</strong>
                                                <small><span>[Diagnosis]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="allergy" class="view_allergie" style="display: none">
                                                <strong>Allergies</strong>
                                                <small><span>[Allergies]</span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td id="mh" class="view_medicalhis" style="display: none">
                                                <strong>Medical History</strong>
                                                <small><span>[MedicalHistories]</span></small>
                                            </td>

                                        </tr>

                                    </tbody>
                                </table>
                                <table class="table table-bordered invoice-summary">

                                    <tbody id="history">
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="clearfix">
                            <table class="table invoice-total">
                                <tbody>
                                    <tr>
                                        <td><strong>Medical Lic :</strong></td>
                                        <td style="text-align: left">----</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Physician</strong></td>
                                        <td style="text-align: left" class="text-bold h4"><span id="printBy"></span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Print time :</strong></td>
                                        <td class="text-bold h4"><span id="PrintDate"></span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div class="well well-sm">
                            <p class="text-bold text-main text-uppercase">Notes &amp; Information</p>
                            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.</p>
                            <p>If you have any questions concerning this invoice, please contact <strong class="text-main">billing@smart.com.mm</strong></p>
                        </div>


                    </div>
                </div>
            </div>
            <div class="col-md-3 no-print">

                <div class="panel">
                    <div class="panel-body">
                        <div class=" patient_lookup" id="lookup_patient_name">
                            <input type="hidden" id="hf_patient_name_id">
                        </div>
                        <div class="row">
                            <div class="date col-md-12 btn-block" id="dtp_from_date" style="width: 100%"></div>
                            <div class="date col-md-12 btn-block" id="dtp_to_date" style="width: 100%"></div>
                        </div>

                        <div class="row">
                            <div style="padding-top: 20px;">
                                <input id="search_all" class="magic-checkbox " type="checkbox" checked>
                                <label class="text-bold" for="search_all">Search All</label>
                            </div>

                            <div class="checkbox ">
                                <!-- Inline Checkboxes -->
                                <input id="chk_all" class="magic-checkbox " type="checkbox" checked>
                                <label for="chk_all" class="text-info text-bold col-md-12 " onclick="selectAll()">Select All </label>
                                <input id="chk_visit" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_visit" class="col-md-12" onclick="Reload()">Visit</label>
                                <%--<input id="chk_complaint" class="magic-checkbox" type="checkbox" checked>--%>
                                <input id="chk_vital_sign" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_vital_sign" class="col-md-12" onclick="Reload()">Vital Sign</label>
                                <input id="chk_tonodata" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_tonodata" class="col-md-12" onclick="Reload()">Tono Data</label>
                               <%-- <label for="chk_complaint" class="col-md-12" onclick="Reload()">Chief Complaints</label>--%>
                                <%--<input id="chk_phyexam" class="magic-checkbox " type="checkbox" checked>
                                <label for="chk_phyexam" class="col-md-12" onclick="Reload()">Physical Exam</label>
                                <input id="chk_progress" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_progress" class="col-md-12" onclick="Reload()">Progress</label>--%>
                               <input id="chk_doc_comm" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_doc_comm" class="col-md-12" onclick="Reload()">Doctor Comment</label>
                                <%--<input id="chk_diagnosis" class="magic-checkbox" type="checkbox" checked>--%>
                                <%--<label for="chk_diagnosis" class="col-md-12" onclick="Reload()">Diagnosis</label>
                                <input id="chk_fam_history" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_fam_history" class="col-md-12" onclick="Reload()">Family Histories   </label>
                                <input id="chk_allergie" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_allergie" class="col-md-12" onclick="Reload()">Allergies</label>
                                <input id="chk_social" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_social" class="col-md-12" onclick="Reload()">Social Histories</label>--%>
                                 <input id="chk_medication" class="magic-checkbox" type="checkbox" checked>
                                <label for="chk_medication" class="col-md-12" onclick="Reload()">Medical Treatment</label>
                                <%--<input id="chk_medicalhis" class="magic-checkbox" type="checkbox" checked>--%>
                                <%--<label for="chk_medicalhis" class="col-md-12" onclick="Reload()">Medical Hisotory</label>--%>
                            </div>
                        </div>

                        <div class="row" style="padding-top: 10px;">

                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print Patient History </a>
                            <a onclick="Reload()" class="btn btn-warning btn-lg btn-block"><i class="demo-pli-refresh "></i>Reload </a>


                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>



</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>

    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageHistorySearch.js")%>'></script>
</asp:Content>
