<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageInPatientMedicalReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageInPatientMedicalReport" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        th#padding {
            padding-left: 17px;
        }
             img#img_smart {
    width: 180px;
}
        span#padding {
            padding-left: 50px;
        }
        /*span#patient {
    padding-left: 19px;
}span#agew{
    padding-left: 64px;
}*/
        div#lookup_visit_no {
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

        a.btn.btn-success.btn-lg.btn-block {
            background-color: #284f80;
        }
        strong.text-main {
    float: left;
}
        .col-sm-6.text-xs-center {
    float: left;
}

        .vitalitem {
            text-align: center;
        }

        img#qr {
            width: 100px;
            float: right;
            margin-bottom: -19px;
            margin-top: -27px;
        }

        .invoice-bill.row {
            margin-top: -34px;
        }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="popup_visit_search">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="visit-panel" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="VisitNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_visit_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_visit_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_visit_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_visit_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 250px;">
                            <div id="gridContainer_visitSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>

    <!--Page content-->
    <!--===================================================-->
    <div id="page-content">
        <div class="row">
            <div class="col-md-9">

                <div class="panel">
                    <div class="panel-body">


                        <div class="invoice-masthead">
                            <div class="invoice-text">
                                <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight: bold">In Patient Medical Report</h3>
                            </div>
                            <div class="invoice-brand" style="white-space: nowrap">
                                <div class="invoice-logo">
                                    <img src='<%= ResolveUrl("../../../img/platform/SMART-Logo-v3.jpg")%>' id="img_smart">
                                </div>
                            </div>
                            <img src="#" id="qr" alt="" />
                        </div>

                            <div class="col-sm-6 text-xs-center">
                                <address>
                                    <strong class="text-main">Patient Name :&nbsp;</strong>

                                    <span id="patient_name"></span>
                                    <br>
                                    <strong class="text-main">Patient No </strong><span id="patient">:&nbsp;</span> <span id="Patientno"></span>
                                    <br>
                                    <strong class="text-main">Age</strong> <span id="agew">:&nbsp;</span> <span id="age"></span>                                   
                                    <br>
                                    <strong class="text-main">Visit No</strong> <span id="visit">:&nbsp;</span> <span id="visit_no"></span>
                                    <table class="invoice-details">
                                    </table>
                                </address>
                            </div>

                        
                        <div class="invoice-bill row">
                              <div class="col-sm-6 text-xs-center">
                                <table class="invoice-details">
                                    <tbody>
                                        <tr>
                                            <td class="text-main text-bold">Invoice No     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right text-info text-bold" style="text-align: left"><span id="invoice_no"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Status     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span class="badge badge-success"><span id="status"></span></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Date of Admission </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right"><span id="visit_date"></span></td>
                                        </tr>

                                           <tr>
                                            <td class="text-main text-bold">Date of Discharge </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right"><span id="invoice_date"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                          
                        </div>

                        <div class="row">
                            <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>
                                            <th>Temp (°C)</th>
                                            <th>BP (mmHg)</th>
                                            <th>PR (/min)</th>
                                            <th>RR (/min)</th>
                                            <th>SpO2 (%)</th>
                                            <th>Body Weight (kg)</th>
                                            <th>Pain Score</th>
                                        </tr>
                                        <tr>

                                            <td style="width: 10%">

                                                <div class="vitalitem">
                                                    <div><span id="Temperature"></span></div>
                                                </div>

                                            </td>


                                            <td style="width: 10%">

                                                <div class="vitalitem">
                                                    <div><span id="Bp"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div><span id="Pulse"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div><span id="Respiratory"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div><span id="Oxygen"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 15%">
                                                <div class="vitalitem">
                                                    <div><span id="Weight"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div><span id="Pain"></span></div>
                                                </div>
                                            </td>

                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>

                                            <td>
                                                <strong>Chief Complaints</strong>
                                                <small><span id="complaints"></span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Diagnosis</strong>
                                                <small><span id="Diagnosis"></span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Physical Exam</strong>
                                                <small><span id="PhysicalExam"></span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Investiagation</strong>
                                                <small><span id="Investiagation"></span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Medication / Treatment</strong>
                                                <small><span id="Medication"></span></small>
                                            </td>

                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Allergies</strong>
                                                <small><span id="Allergies"></span></small>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>
                                                <strong>Medical History</strong>
                                                <small><span id="medicalHistory"></span></small>
                                            </td>

                                        </tr>
                                        <tr>
                                            <td>
                                                <strong>Doctor Comment</strong>
                                                <small><span id="DoctorComt"></span></small>
                                            </td>

                                        </tr>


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
                                        <td><strong>Physician :</strong></td>
                                        <td style="text-align: left" class="text-bold h4"><span id="doctorname"></span></td>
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

                        <div id="lookup_visit_no">
                            <input type="hidden" id="hf_visit_id">
                        </div>

                        <div class="row">
                            <%-- <a href="javascript:window.print()" class="btn btn-lg btn-default btn-block"><i class="demo-pli-search "></i> Search by Visit No </a>--%>
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print Report </a>
                            <a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                            <a href="#" onclick="GotoCertificate(); return false;" class="btn btn-success btn-lg btn-block">Go to Certificate</a>
                            <a href="#" onclick="GotoODPecord(); return false;" class="btn btn-success btn-lg btn-block">Go to OPD record</a>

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
    <script src='<%=ResolveUrl("../../../js/jquery.classyqr.min.js") %>'></script>


    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageInPatientMedicalReport.js")%>'></script>
</asp:Content>
