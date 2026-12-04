<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageOPDRecord.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageOPDRecord" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        th#padding {
            padding-left: 17px;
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

        img#img_smart {
            width: 180px;
        }

        .invoice-text {
            margin-top: 28px;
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
            width: 35.333333%;
            float: left;
        }

        .col-md-1.padding {
            text-align: right;
            width: 9.33333333%;
            float: left;
        }

        .col-md-3.ItemFrame {
            width: 50%;
            float: left;
        }

        .col-md-4 {
            width: 33.333%;
            float: left;
        }

        .col-md-12 {
            width: 100%;
            float: left;
        }

        table.table.table-bordered.invoice-summary {
            margin-bottom: 5px;
        }

        tr.left {
            height: 15px;
            border: double;
            border-color: white;
        }

        #container .table td {
            border-top: 0px solid rgba(0, 0, 0, 0.07);
        }

        .table_vitalsign {
            margin-top: 0px;
            font-size: small;
        }

        .invoice-bill.row {
            margin-top: -33px;
        }

        td.left {
            padding-left: 24px;
        }

        #container .invoice-summary tbody > tr > td {
            vertical-align: top;
        }

        .vitalitem {
            font-size: small;
        }

        span.text-main.allergy {
            padding-left: 16px;
        }

        a.btn.btn-warning.btn-lg.btn-block.certificate {
            background-color: #214179;
        }

        a.btn.btn-warning.btn-lg.btn-block.vital {
            background-color: #618e34;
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
                                <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight: bold">OPD Record</h3>
                            </div>
                            <div class="invoice-brand" style="white-space: nowrap">
                                <div class="col-sm-2 invoice-logo">
                                    <img src='<%= ResolveUrl("../../../img/platform/SMART-Logo-v3.jpg")%>' id="img_smart">
                                </div>
                            </div>
                        </div>

                        <div class="invoice-bill row">
                            <div class="col-sm-6 text-xs-center ]">
                                <table class="invoice_detail_left">
                                    <tbody>
                                        <tr class='left'>
                                            <td class="text-main text-bold">Patient Name     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right text-info text-bold" style="text-align: left"><span id="patient_name"></span></td>
                                        </tr>
                                        <tr class='left'>
                                            <td class="text-main text-bold">Doctor     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="Doctor"></span></td>
                                        </tr>
                                        <tr class='left'>
                                            <td class="text-main text-bold">Age  </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="age"></span></td>
                                        </tr>
                                        <tr class='left'>
                                            <td class="text-main text-bold">Sex</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="sex"></span></td>
                                        </tr>
                                    </tbody>
                                </table>

                            </div>
                            <div class="col-sm-6 text-xs-center">
                                <table class="invoice-details">
                                    <tbody>
                                        <tr>
                                            <td class="text-main text-bold">Visit No     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right text-info text-bold" style="text-align: left"><span id="visit_no"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Department     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="department"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Visit Date </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="visit_date"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Date of Brith</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span id="dob"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                        </div>
                        <div class="col-md-12 " style="margin-left: -7px">
                            <span class="text-main text-bold">Allergy List</span>
                            <span class="text-main allergy">:&nbsp;</span>
                            <span class="text-right text-warning"><span id="allergy"></span></span>
                        </div>
                        <div class="row ">
                            <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>
                                            <th>Vital Sign Information</th>
                                            <th>Status On Arival</th>
                                            <th>Treatment</th>
                                            <th>Time</th>
                                            <th>Nurse</th>
                                        </tr>
                                        <tr>

                                            <td style="width: 28%">

                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">Weight</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="Weight"></span></div>
                                                    <div class="col-md-4" style="float: left">Kgs</div>
                                                </div>
                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">Height</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="height"></span></div>
                                                    <div class="col-md-4" style="float: left">cm</div>
                                                </div>
                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">BP</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="Bp"></span></div>
                                                    <div class="col-md-4" style="float: left">mmHg</div>
                                                </div>
                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">Pluse</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="Pulse"></span></div>
                                                    <div class="col-md-4" style="float: left">time/min</div>
                                                </div>
                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">Temp</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="Temperature"></span></div>
                                                    <div class="col-md-4" style="float: left">°C</div>
                                                </div>
                                                <div class="vitalitem">
                                                    <div class="col-md-4 " style="float: left">Resp</div>
                                                    <div class="col-md-4" style="float: left; text-align: right"><span id="Respiratory"></span></div>
                                                    <div class="col-md-4" style="float: left">time/min</div>
                                                </div>


                                            </td>


                                            <td style="width: 22%">

                                                <small>(  )Walk  </small>
                                                <br>
                                                <small>(  )WeelChair </small>
                                                <br>
                                                <small>(  )StretchChair </small>
                                                <br />

                                                <small>Gernral Appearaence :</small>
                                                <br />
                                                <small>(  )Fair to good     </small>
                                                <br />
                                                <small>(  )Other____________ </small>
                                            </td>
                                            <td style="width: 30%">
                                                <span class="body_text">
                                                    <small style="margin-top: 0px"><span id="treatment"></span></small>
                                                </span>
                                            </td>
                                            <td style="width: 10%">
                                                <span class="body_text">
                                                    <small style="margin-top: 0px"><span id=""></span></small>
                                                </span>
                                            </td>
                                            <td style="width: 10%">
                                                <span class="body_text">
                                                    <small style="margin-top: 0px"><span id=""></span></small>
                                                </span>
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

                                            <td style="width: 50%">
                                                <strong>Chief Complaints</strong>
                                                <small><span id="complaints"></span></small>
                                            </td>
                                            <td style="width: 50%">
                                                <strong>Physical Examination</strong>
                                                <small><span id="PhysicalExam"></span></small>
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

                                            <td style="width: 50%">
                                                <strong>present  illness</strong>
                                                <small><span id="illness"></span></small>
                                            </td>
                                            <td style="width: 50%">
                                                <strong>Investigation</strong>
                                                <small><span id="Investigation"></span></small>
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

                                            <td style="width: 50%">
                                                <strong>Past History</strong>
                                                <small><span id="Past"></span></small>
                                            </td>
                                            <td style="width: 50%">
                                                <strong>Diagnosis</strong>
                                                <small><span id="Diagnosis"></span></small>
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

                                            <td style="width: 50%">
                                                <strong>Problem List</strong>
                                                <small><span id="Problem"></span></small>
                                            </td>
                                            <td style="width: 50%">
                                                <strong>Progess Note</strong>
                                                <small><span id="Progess"></span></small>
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

                                            <td style="width: 50%">
                                                <strong>Doctor Comment</strong>
                                                <small><span id="DoctorComt"></span></small>
                                            </td>
                                            <td style="width: 50%">
                                                <strong>Medication</strong>
                                                <small><span id="Medication"></span></small>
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
                            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam era.</p>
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
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print certificate </a>
                            <a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                            <a href="#" onclick="GotoCertificateRecord(); return false;" class="btn btn-warning btn-lg btn-block certificate">Go to Certificate</a>
                            <a href="#" onclick="GotoVital(); return false;" class="btn btn-warning btn-lg btn-block vital">Go to Vital Sign</a>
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
    <script src='<%= ResolveUrl("pageOPDRecord.js")%>'></script>
</asp:Content>
