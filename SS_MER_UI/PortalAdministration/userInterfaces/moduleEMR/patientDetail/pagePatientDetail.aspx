<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pagePatientDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.patientDetail.pagePatientDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }


        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

       .btnAvsearch {
            width:75px;
            /*margin-left: 10px;
            margin-right: 10px;*/           
        }

        ol#Bu_Lnk {
            margin-top: 10px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 85px;
            border-radius: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 100px;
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

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            float: right;
            width: 96px;
            border-radius: 14px;
            font-size: 14px;
        }

        .dx-widget {
            color: #333;
            font-weight: 400;
            font-size: 14px;
            font-family: 'Pyidaungsu';
            line-height: 1.35715;
        }

        .dx-lookup-field {
            padding-top: 8px;
        }

        #my_camera {
            width: 320px;
            height: 240px;
            border: 1px solid black;
        }


        img#results {
            border: 2px solid darkgray;
            width: 178px;
            height: 190px;
            margin-left: -70px;
        }

        .cambutton {
            font-size: 1.5rem;
            border: 2px solid white;
            border-radius: 100px;
            width: 40px;
            height: 40px;
            padding: 5px;
            text-align: center;
            margin-left: 50%;
            margin-top: 5%;
            transition: .5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .camicon {
            position: relative;
            top: -30%;
            margin-left: 14px;
            transform: translateY(-52%);
            text-align: center;
        }

        .cambutton:hover {
            width: 60px;
            background-color: darkgray;
            transition: .3s;
        }

        .cambutton:active {
            box-shadow: 0px 2px 5px rgba(0,0,0,0.2);
            transition: .05s
        }

        .camcontainer {
            width: 250px;
            height: 100px;
            /* margin: 20% auto; */
            color: #211f1f;
            font-size: 1rem;
            font-family: Arial,Helvetica Neue,Helvetica,sans-serif;
        }


        .col-md-2.nametb {
            width: 9pc;
        }

        #upload {
            border-radius: 20px;
            background-color: #0AA344;
            color: white;
            border-color: white;
        }

        img#photoicon {
            width: 34px;
        }

        .firstlable {
            margin-left: -10px;
            margin-right: 10px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SavePatientDetail();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div class="col-md-10">
        <div id="page-title">


            <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
            <!--End page title-->


            <!--Breadcrumb-->
            <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
            <ol class="breadcrumb" style="padding-top: 10px;">
                <li><a href="#"><i class="demo-pli-home"></i></a></li>
                <li><a href="#">HMS</a></li>
                <li><a href="patient_list">Patient List </a></li>
                <li class="active">Patient Detail Form</li>

            </ol>
            <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
            <!--End breadcrumb-->
        </div>
    </div>
    <ol class="menucrumb" id="Bu_Lnk">

        <%--  <li>
            <button class="btn btn-success usercontrol_create new_button btn_go" type="button" onclick="GoPage('Visit');return false;">
                <span class="iconify" data-icon="ion:walk" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Visit</span></button></li>
        <li>
            <button style="background-color: #e23030; border-radius: 14px;" class="btn btn-success  btn-rounded usercontrol_create new_button" type="button" onclick="GoPage('Patient');return false;">
                <span class="iconify" data-icon="fa-solid:id-card-alt" data-inline="false"></span>
                <br />
                <span class="bold Mc" data-translate="_save">Patient Info</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage('Vital');return false;">
                <span class="iconify" data-icon="el:heart-empty" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Vital Sign</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create me_button btn_go" type="button" onclick="GoPage('Medical');return false;">
                <span class="iconify" data-icon="emojione-monotone:person-in-bed" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Medical Record</span></button>
        </li>
        <li>
            <button  class="btn btn-success  btn-rounded usercontrol_create new_button btn_go" type="button" onclick="GoPage('Order');return false;">
                <span class="iconify" data-icon="ant-design:shopping-cart-outlined" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Order</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage('Invoice');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Invoice</span></button>
        </li>--%>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage('historyReport');return false;" style="display:none">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Print History</span></button>
        </li>

    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">


        <div class="tab-base">

            <!--Nav tabs-->
            <ul class="nav nav-tabs">
                <li class="active"><a data-toggle="tab" href="#tab_patient_detail" aria-expanded="true"><i class="demo-psi-find-user"></i>&nbsp;Patient Details</a></li>
            </ul>

            <div class="tab-content">
                <div id="tab_patient_detail" class="tab-pane fade active in">

                    <!--Panel body-->
                    <div class="panel-body" id="panel_list_background">
                        <form class="form-horizontal" id="Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            
                            <div class="col-md-11">
                                    <div class="form-group">
                                        <label for="tb_no" class="col-md-1 control-label firstlable" data-translate="PatientNo">Patient No</label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_no" placeholder="Patient No" readonly>
                                        </div>

                                    </div>

                                    <div class="form-group">
                                        <label for="lookup_mrd_type" class="col-md-1 control-label firstlable" data-translate="">MRD Type<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-3">
                                            <div id="lookup_mrd_type"></div>
                                            <input type="text" id="hf_type_mrd_id" data-parsley-required-message='Require MRD Type' required>
                                        </div>

                                        <div class="checkbox col-md-1" style="text-align: left">
                                            <!-- Inline Checkboxes -->
                                            <input id="chk_vip" class="magic-checkbox" type="checkbox" onchange="SelectVIPType()">
                                            <label for="chk_vip">VIP</label>
                                        </div>


                                        <div class="col-md-2" >
                                            <div id="lookup_v_patient_type" style="display:none"></div>
                                            <input type="text" id="hf_v_patient_type_id">
                                        </div>


                                    </div>

                                    <div class="form-group">
                                        <label for="tb_f_name" class="col-md-1 control-label firstlable" data-translate="">Name<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-3">
                                            <div id="lookup_title"></div>
                                            <input type="text" id="hf_title_id">
                                        </div>
                                        <div class="col-md-2 nametb">
                                            <input type="text" class="form-control " id="tb_f_name" placeholder="First Name" data-parsley-required-message='Require First Name' maxlength="10'" required>
                                        </div>

                                        <div class="col-md-2 nametb">
                                            <input type="text" class="form-control " id="tb_m_name" placeholder="Middle Name" maxlength="10">
                                        </div>

                                        <div class="col-md-2 nametb">
                                            <input type="text" class="form-control " id="tb_l_name" placeholder="Last Name" maxlength="10">
                                        </div>

                                        <div class="checkbox col-md-2" style="text-align: left">
                                            <!-- Inline Checkboxes -->
                                            <input id="chk_anonymous" class="magic-checkbox" type="checkbox">
                                            <label for="chk_anonymous">Is Anonymous</label>
                                        </div>

                                    </div>

                                    <div class="form-group">
                                        <label for="lookup_gender" class="col-md-1 control-label firstlable" data-translate="">Gender</label>
                                        <div class="col-md-3">
                                            <div id="lookup_gender"></div>
                                            <input type="text" id="hf_gender_id">
                                        </div>
                                        <label for="tb_guardian" class="col-md-1 control-label" data-translate="Guardian" style="text-align: right">Guardian</label>
                                        <div class="col-md-2">
                                            <input type="text" class="form-control" id="tb_guardian" placeholder="Guardian" maxlength="30">
                                        </div>
                                        <label for="lookup_occupation" class="col-md-1 control-label" data-translate="" style="text-align: right">Occupation</label>
                                        <div class="col-md-3">
                                            <div id="lookup_occupation"></div>
                                            <input type="text" id="hf_occupation_id">
                                        </div>
                                    </div>

                                    <div class="form-group">
                                        <label for="tb_year" class="col-md-1 control-label firstlable" data-translate="LastName">Date of Birth</label>
                                        <div class="col-md-1">
                                            <input type="text" class="form-control" id="tb_day" placeholder="Day" maxlength="2">
                                        </div>

                                        <div class="col-md-1">
                                            <input type="text" class="form-control" id="tb_month" placeholder="Month" maxlength="2">
                                        </div>
                                        <div class="col-md-1">
                                            <input type="text" class="form-control" id="tb_year" placeholder="Year" maxlength="4">
                                        </div>


                                        <div class="checkbox col-md-2" style="text-align: left">
                                            <!-- Inline Checkboxes -->
                                            <input id="chk_bud_date" class="magic-checkbox" type="checkbox">
                                            <label for="chk_bud_date">Buddhist Date</label>
                                        </div>

                                        <div class="checkbox col-md-3" style="text-align: left">
                                            <!-- Inline Checkboxes -->
                                            <input id="chk_dob_approxi" class="magic-checkbox" type="checkbox">
                                            <label for="chk_dob_approxi">DOB Approximate</label>
                                        </div>

                                        <%--  <div class="col-md-2">
                                    <div class="date" id="dtp_dateOfBirth" style="width: 100%"></div>
                                </div>--%>
                                    </div>

                                    <div class="form-group">
                                        <label for="tb_nationalID " class="col-md-1 control-label firstlable"  data-translate="NationalID">National ID</label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_nationalID" placeholder="National ID" maxlength="30">
                                        </div>

                                    </div>                                                                 
                                
                                 
                              </div>
                                       <div class="form-group">
                                         <div class="col-md-1">
                                     <img src='<%= ResolveUrl("../../../img/free patient.jpg")%>' id="results" / onclick="RemovePhotoConfirmation();return false;">
                                     
                                     <button id="upload" type="button" onclick="open_webcam();return false;" >
                                   <img src="https://img.icons8.com/ios-filled/50/000000/compact-camera.png" id="photoicon"/><span style="font-size:Large"></span></button>
                                   <%-- 
                                      <button class=" col-md-5 btn btn-success  btn-labeled" "="" type="button" id="remove_photo" onclick="RemovePhotoConfirmation();return false;" style="background-color:red;display:none">
                                     <i class="btn-label ion-close"></i><span class="bold">Clear</span></button>--%>
                                  </div>     
                                
                                  </div>                    
                            
                            <hr />

                            <div class="form-group">
                                <label for="lookup_blood_gp" class="col-md-1 control-label" data-translate="">Blood</label>
                                <div class="col-md-3">
                                    <div id="lookup_blood_gp"></div>
                                    <input type="text" id="hf_blood_gp_id">
                                </div>
                                <label for="lookup_nationality" class="col-md-1 control-label" data-translate="" style="text-align: right">Nationality</label>
                                <div class="col-md-3">
                                    <div id="lookup_nationality"></div>
                                    <input type="text" id="hf_nationality_id">
                                </div>
                                <label for="lookup_pre_lan" class="col-md-1 control-label" data-translate="" style="text-align: right">Language</label>
                                <div class="col-md-3">
                                    <div id="lookup_pre_lan"></div>
                                    <input type="text" id="hf_pre_lan_id">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="lookup_patient_type" class="col-md-1 control-label" data-translate="">Patient</label>
                                <div class="col-md-3">
                                    <div id="lookup_patient_type"></div>
                                    <input type="text" id="hf_patient_type_id">
                                </div>
                                <label for="lookup_religion" class="col-md-1 control-label" data-translate="" style="text-align: right">Religion</label>
                                <div class="col-md-3">
                                    <div id="lookup_religion"></div>
                                    <input type="text" id="hf_religion_id">
                                </div>
                                <span class="col-md-1"></span>
                                <div class="checkbox col-md-3" style="text-align: left">
                                    <!-- Inline Checkboxes -->
                                    <input id="chk_inrerpreter_req" class="magic-checkbox" type="checkbox">
                                    <label for="chk_inrerpreter_req">Interpreter Required</label>
                                </div>
                            </div>
                            <hr />

                            <div class="form-group">
                                <label for="tb_building" class="col-md-1 control-label" data-translate="Building">Building</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_building" placeholder="Building" maxlength="30">
                                </div>
                                <label for="tb_address_no" class="col-md-1 control-label" data-translate="AddressNo" style="text-align: right">Address</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_address_no"  maxlength="50">
                                </div>
                                <label for="tb_lane" class="col-md-1 control-label" data-translate="Lane" style="text-align: right">Street</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_lane"  maxlength="30">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_road" class="col-md-1 control-label" data-translate="Road">Road</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_road" placeholder="Road"  maxlength="30">
                                </div>
                                <label for="tb_area" class="col-md-1 control-label" data-translate="Area" style="text-align: right">Area</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_area" placeholder="Area"  maxlength="30">
                                </div>
                                <label for="tb_town" class="col-md-1 control-label" data-translate="City" style="text-align: right">City</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_town" placeholder="City"  maxlength="30">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_district" class="col-md-1 control-label" data-translate="District">District</label>
                                <div class="col-md-2">
                                    <input type="text" class="form-control" id="tb_district" placeholder="District"   maxlength="30">
                                </div>
                                <div class="checkbox col-md-1" style="text-align: right">
                                    <!-- Inline Checkboxes -->
                                    <input id="chk_distirct" class="magic-checkbox" type="checkbox">
                                    <label for="chk_distirct">Edit</label>
                                </div>
                                <label for="tb_country" class="col-md-1 control-label" data-translate="Country" style="text-align: right">Country</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_country" placeholder="Country"  maxlength="30">
                                </div>
                                <label for="tb_c_code" class="col-md-1 control-label" data-translate="CountryCode" style="text-align: right">Zipcode</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_c_code" placeholder="CountryCode"  maxlength="30">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_state" class="col-md-1 control-label" data-translate="State">State</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_state" placeholder="State/ Province"  maxlength="50">
                                </div>


                                <label for="tb_insurance" class="col-md-1 control-label " id="lbl_insurance" style="text-align: right">Insurance</label>
                                <div class="col-md-3" id="the_insurance_form">
                                    <div id="lookup_insurance"></div>
                                    <input type="text" id="hf_insurance_id">
                                </div>
                                <div id="div_insurance_control_popup" style="display: none;">
                                    <div class="btn-group ">
                                        <button class="btn btn-primary" onclick="GoInsuranceDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success" onclick="Load_Insurance_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_email" class="col-md-1 control-label" data-translate="Email">Email</label>
                                <div class="col-md-3">
                                    <input type="email" class="form-control" id="tb_email" placeholder="Email"  maxlength="70">
                                </div>
                                <label for="tb_phone" class="col-md-1 control-label" data-translate="MobileNo" style="text-align: right">Phone</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_phone" placeholder="MobileNo"  maxlength="50">
                                </div>
                                <label for="tb_residential_ph" class="col-md-1 control-label" data-translate="ResidentialPhone" style="text-align: right">Residential</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_residential_ph" placeholder="ResidentialPhone" maxlength="50">
                                </div>

                            </div>
                            <hr />

                            <div class="form-group">
                                <label for="dtp_active_from" class="col-md-1 control-label">From</label>
                                <div class="col-md-3">
                                    <div class="date" id="dtp_active_from" style="width: 100%"></div>
                                </div>
                                <label for="dtp_active_to" class="col-md-1 control-label" style="text-align: right">Active To</label>
                                <div class="col-md-3">
                                    <div class="date" id="dtp_active_to" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="lookup_rec_new" class="col-md-1 control-label" data-translate="">Recieve News</label>
                                <div class="col-md-3">
                                    <div id="lookup_rec_new"></div>
                                    <input type="text" id="hf_rec_new_id">
                                </div>
                                <label for="lookup_status" class="col-md-1 control-label" data-translate="" style="text-align: right">Status</label>
                                <div class="col-md-3">
                                    <div id="lookup_status"></div>
                                    <input type="text" id="hf_status_id">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_reg_by" class="col-md-1 control-label <%--Tools_Label--%>" id="lbl_reg_by">Register By</label>
                                <div class="col-md-3" id="the_reg_by_form">
                                    <div id="lookup_reg_by"></div>
                                    <input type="text" id="hf_reg_by_id">
                                </div>
                                <div id="div_reg_by_control_popup" style="display: none;">
                                    <div class="btn-group ">
                                        <button class="btn btn-primary" onclick="GoUserDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success" onclick="Load_User_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                    </div>
                                </div>


                                <label for="dtp_reg_on" class="col-md-1 control-label" style="text-align: right">Reg Date</label>
                                <div class="col-md-3">
                                    <div class="date" id="dtp_reg_on" style="width: 100%"></div>
                                </div>                                                              

                                     <label for="tb_location" class="col-md-1 control-label "  style="text-align: right"  id="lbl_location">Location<span style="color: red">&nbsp;*</span></label>

                                <div class="col-md-3">
                                    <div id="lookup_location">
                                    </div>
                                    <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_note" class="col-md-1 control-label"></label>
                                <div class="col-md-10">
                                    <small><span id="lbl_created"></span></small>
                                    <br />
                                    <small><span id="lbl_modified"></span></small>
                                    <br />
                                </div>
                            </div>

                            <fieldset>
                                <legend>Image Upload:</legend>
                                <div class="col-md-offset-1 col-md-11 ">

                                    <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                </div>

                            </fieldset>


                        </form>
                    </div>
                </div>


            </div>
        </div>
    </div>

    <div id="page-content">

        <!--Nav tabs-->

        <!--Tabs Content-->
        <div class="tab-content">
            <div id="tab_body_1" class="tab-pane fade active in">
                <div class="row" id="panel_list_background">
                    <div class="col-md-12">
                        <div class="panel" style="padding: 10px;">


                            <!--Panel heading-->
                            <div class="panel-heading">
                                <div class="row">
                                    <div class="col-md-12">


                                        <div class="col-md-10">
                                            <h6 class="modal-title"><span data-translate="" id="lbl_patient_info"></span></h6>
                                            <h5><span data-translate="" id="lbl_visitor_info"></span></h5>
                                            <h5><span data-translate="" id="lbl_address_info"></span></h5>
                                            <h5><span data-translate="" id="lbl_contact_info"></span></h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="row"></div>

                            <div class="panel-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div id="patientID_show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddPatient();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Patient ID (<span class="patient_ID_Count">0</span>)
                                               
                                            </span>

                                            <div id="gv_patient_ID"></div>

                                        </div>




                                    </div>

                                    <div class="col-md-6">
                                        <div id="patient_Other_show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddPatientOtherName();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Patient Other Name (<span class="patientOtherNameCount">0</span>)
                                               
                                            </span>

                                            <div id="gv_patientOtherName"></div>

                                        </div>
                                    </div>

                                </div>

                            </div>



                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   Start:: Insurance Search Panel--%>

    <div id="popup_insurance_search" style="display: none">
        <div id="panel_list_background3"></div>
        <div class="panel">

            <div class="panel-body" id="insurance_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="Insurance">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_insurance_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_Insurance_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_insurance_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_insurance_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_InsuranceSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Insurance Search Panel--%>

      <%--   Start:: Upload Photo--%>

    <div id="popup_webcam" style="display: none ;" >
        <div id="panel_list_background2"></div>
        <div class="panel">

                     <div class="panel-body">                               
                        <form class="form-horizontal" onsubmit="return false;">
                          <div id="my_camera" ></div>
                             <div class="camcontainer">
                                      <div class="cambutton" onclick="Capture();return false;">
    
                                     <span class="iconify" data-icon="emojione:radio-button" data-inline="false"></span>
    
                                </div>
                                    <%-- <p>Save Button</p>--%>
                                </div>
                        <br />                        
                       
                 </form>                                        
            </div>
        </div>
    </div>
    <%--   End:: Upload Photo--%>

      <%--   Start:: Location Search Panel--%>
    <div id="popup_location_search" style="display: none">
        <div id="panel_list_background6"></div>
        <div class="panel">

            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_location_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                               
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_location_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_location_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_LocationSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../../js/webcam.js") %>'></script>
    <script src='<%= ResolveUrl("~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>

    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pagePatientDetail.js")%>'></script>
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
</asp:Content>
