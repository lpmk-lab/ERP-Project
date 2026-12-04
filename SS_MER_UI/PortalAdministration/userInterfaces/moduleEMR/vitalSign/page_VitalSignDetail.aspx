<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_VitalSignDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.vitalSign.page_VitalSignDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        button.btn.btn-dark.btn-rounded.btn-labeled.usercontrol_create.btnAddNew {
            background-color: #0aa344;
            border: azure;
        }

        .col-md-6.over {
            margin-top: -14px;
            margin-left: 10px;
        }

        div#over {
            width: 10px;
            height: 10px;
            background-color: red;
        }

        div#under {
            width: 10px;
            height: 10px;
            background-color: blue;
        }

        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        div#page-content1 {
            margin-left: 1.5%;
            margin-right: 1.5%;
        }

        div#tital_vitals {
            margin-left: 20px;
            padding-top: 10px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        ol#Bu_Lnk {
            margin-top: 10px;
        }

        new_button {
            width: 85px;
            border-radius: 14px;
        }

        .btnAvsearch {
            width: 80px;
            margin-left: 10px;
            margin-right: 10px;
        }

        span.bold.Mc {
            padding-left: -19px;
            margin-left: -8px;
        }

        svg.iconify {
            width: 50px;
            height: 22px;
        }

        .btn_go {
            background: #0aa344;
            border-radius: 14px;
        }

        .col-md-6 {
            width: 47%;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 85px;
            border-radius: 14px;
            font-size: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 110px;
            font-size: 14px;
        }

        button.btn.btn-success.usercontrol_create.new_button {
            font-size: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button.btn_go {
            width: 92px;
        }

            button.btn.btn-success.btn-rounded.usercontrol_create.new_button.btn_go.medicalrc {
                width: 104px;
                padding-left: 5px;
            }

        input.dx-texteditor-input {
            padding-left: 3px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveVitalSign();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>

        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">EMR </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="vitalSign_list">Vital Signs</a></li>
    <%--<li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Medicine Invoice </a></li>--%>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->




    <ol class="menucrumb" id="Bu_Lnk">
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create  new_button  btn_go" type="button" onclick="GoPage('Visit');return false;">
                <span class="iconify" data-icon="ion:walk" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Visit</span></button></li>
        <li>
            <button class="btn btn-success  btn-rounded   usercontrol_create new_button btn_go" type="button" onclick="GoPage('Patient');return false;">
                <span class="iconify" data-icon="fa-solid:id-card-alt" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Patient Info</span></button>
        </li>
        <li>
            <button style="background-color: #e23030; border-radius: 14px;" class="btn btn-success  btn-rounded  usercontrol_create new_button" type="button" onclick="GoPage('Vital');return false;">
                <span class="iconify" data-icon="el:heart-empty" data-inline="false"></span>
                <br />
                <span class="bold Mc" data-translate="_save">Vital Sign</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go medicalrc" type="button" onclick="GoPage('Medical');return false;">
                <span class="iconify" data-icon="emojione-monotone:person-in-bed" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Medical Record</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded usercontrol_create new_button btn_go" type="button" onclick="GoPage('Order');return false;">
                <span class="iconify" data-icon="ant-design:shopping-cart-outlined" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Order</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage('Invoice');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Invoice</span></button>
        </li>
    </ol>





    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->

</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">


        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="row">

                       <%--     <div class="panel-heading col-md-10">
                                <h4 class="modal-title"><span data-translate="VitalSign">Vital Sign  - Detail Information</span> </h4>
                            </div>--%>

              <%--              <div class="col-md-1">
                                <div class="row">
                                    <div id="under"></div>
                                    <div data-translate="" style="color: blue" class="col-md-6 over">Under</div>
                                </div>
                            </div>

                            <div class="col-md-1">
                                <div class="row">
                                    <div id="over"></div>
                                    <div data-translate="" style="color: red" class="col-md-6 over">Over</div>
                                </div>
                            </div>

                        </div>--%>


                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="dtp_vitalsign_on" class="col-md-1 control-label">Sign On</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_vitalsign_on" style="width: 100%"></div>
                                    </div>
                                    <label for="tb_visit" class="col-md-1 control-label" id="lbl_visit" style="text-align: right">Visit No<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-2" id="the_visit_form">
                                        <div class="visit_lookup" id="lookup_visit"></div>
                                        <input type="text" id="hf_visit_id" data-parsley-required-message='Please Fill Visit No.' required>
                                    </div>
                                    <div id="div_visit_no_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoVisitDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_Visit_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>

                                    </div>
                                    <div class="col-md-1"></div>
                                    <div class="col-md-2">
                                        <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create btnAddNew" type="button" onclick="LoadNewVital();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New Vital Sign</span></button></li>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_patient_name" class="col-md-1 control-label " id="lbl_patient_name">Patient<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3 ">
                                        <div class=" patient_lookup" id="lookup_patient_name" style="pointer-events: none; background-color: #eee;"></div>
                                    </div>
                                    <div id="div_patient_name_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoPatientDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_PatientName_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                    <input type="hidden" id="hf_patient_name_id">
                                    <label for="tb_patient_age" class="col-md-1 control-label " id="lbl_patient_age" style="text-align: right">Age<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-2 ">
                                        <div class="patient_lookup" id="lookup_patient_age" style="pointer-events: none; background-color: #eee;">
                                        </div>
                                    </div>
                                    <div id="div_patient_age_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoPatientDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_PatientNo_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>

                                    <label for="lookup_status" class="col-md-1 control-label" data-translate="" style="text-align: right; display: none">Status</label>
                                    <div class="col-md-2" style="display: none">
                                        <div id="lookup_status"></div>
                                        <input type="text" id="hf_status_id">
                                    </div>

                                    <label for="tb_bmi" class="col-md-1 control-label" style="text-align: right">BMI</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_bmi" placeholder="kg/m2" readonly>
                                    </div>

                                    <div class="col-md-2">
                                        <span data-translate="" id="lbl_bmi"></span>
                                    </div>

                                </div>


                                <div class="form-group">
                                    <label for="tb_weight" class="col-md-1 control-label">Weight</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_weight" placeholder="kg" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)" onchange="Calculate()">
                                    </div>

                                    <label for="tb_height" class="col-md-1 control-label" style="text-align: right">Height</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_height" placeholder="cm" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)" onchange="Calculate()">
                                    </div>

                                    <label for="tb_bsa" class="col-md-1 control-label" style="text-align: right">BSA</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_bsa" readonly>
                                    </div>

                                </div>

                                <div class="form-group">
                                    <label for="tb_pulse" class="col-md-1 control-label">Pulse</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_pulse" placeholder="bpm" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)" onchange="Calculate()">
                                    </div>

                                    <label for="tb_systolic" class="col-md-1 control-label" style="text-align: right">Systolic</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_systolic" placeholder="mm Hg" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)" onchange="Calculate()">
                                    </div>

                                    <label for="tb_oxygen" class="col-md-1 control-label" style="text-align: right">SI</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_short_index" readonly>
                                    </div>


                                </div>

                                <div class="form-group">
                                    <label for="tb_diastolic" class="col-md-1 control-label">Diastolic</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_diastolic" placeholder="mm Hg" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)" onchange="Calculate()">
                                    </div>

                                    <label for="tb_oxygen" class="col-md-1 control-label" style="text-align: right">Oxygen</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_oxygen" placeholder="%" maxlength="10">
                                    </div>

                                    <label for="tb_waist" class="col-md-1 control-label" style="text-align: right">MAP</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_map" maxlength="10" readonly>
                                    </div>

                                </div>

                                <div class="form-group">
                                    <label for="tb_temperature" class="col-md-1 control-label">Temperature</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_temperature" placeholder="°C" maxlength="10" onchange="CheckIsNormal()">
                                    </div>

                                    <label for="tb_respiratory" class="col-md-1 control-label" style="text-align: right">Respiratory</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_respiratory" placeholder="/min" maxlength="10" onchange="CheckIsNormal()">
                                    </div>

                                    <label for="tb_pain" class="col-md-1 control-label" style="text-align: right">PP</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_pulse_pressure" readonly>
                                    </div>
                                </div>



                                <div class="form-group">

                                    <label for="tb_pain" class="col-md-1 control-label">Pain</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" maxlength="10" id="tb_pain">
                                    </div>

                                    <label for="tb_waist" class="col-md-1 control-label" style="display: none; text-align: right">Waist</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_waist" style="display: none">
                                    </div>

                                </div>



                                <%--                                <div class="form-group">
                                    <label for="tb_note" class="col-md-1 control-label"></label>
                                    <div class="col-md-10">
                                        <small><span id="lbl_created"></span></small>
                                        <br />
                                        <small><span id="lbl_modified"></span></small>
                                        <br />
                                    </div>
                                </div>--%>

                                <%--  <fieldset>
                                    <legend>Image Upload:</legend>
                                    <div class="col-md-offset-2 col-md-10 ">
                                     
                                        <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                    </div>
                                    
                                </fieldset>--%>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </div>
 <%--   <div id="page-content1">--%>
        <div class="panel">
            <div class="panel-heading" id="tital_vitals">
                <h4 class="modal-title"><span data-translate="VitalSign">Vital Sign List<span id="VisitNoTitle"></span></span></h4>
            </div>
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class="dx-viewport demo-container" id="panel_list_background1" <%--style="min-height: 300px;"--%>>
                            <div id="gridContainer"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    <%--</div>--%>
        
    <%--   Start:: Visit Search Panel--%>

    <div id="popup_visit_search">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="visit_grid" style="display: none">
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
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_visitSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    <%--   End:: Visit Search Panel--%>


    <%--   Start:: Patient Search Panel--%>

    <div id="popup_patient_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="patient_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_name" class="col-md-1 control-label" data-translate="PatientName">Search</label>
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>


    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_VitalSignDetail.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">

        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research" onclick="do_single_search();return false;">Search</button>
                    </span>
                </div>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">

                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-md-12">
            <label for="tb_note"></label>
            <div class="col-md-12">
                <small><span id="lbl_created"></span></small>
                <br />
                <small><span id="lbl_modified"></span></small>

            </div>
        </div>
    </div>
</asp:Content>
