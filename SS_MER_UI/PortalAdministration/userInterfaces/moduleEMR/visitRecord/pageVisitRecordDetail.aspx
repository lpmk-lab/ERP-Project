<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageVisitRecordDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.visitRecord.pageVisitRecordDetail" %>
<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/lobibox-master/dist/css/lobibox.min.css")%>' rel="stylesheet" />

<style>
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

        .btnAvsearch {
            width: 80px;
            margin-left: 10px;
            margin-right: 10px;
        }

        .alert-warning {
            color: #856404;
            background-color: #fff3cd;
            border-color: #ffeeba;
        }

        span#visitno {
            color: fuchsia;
        }

        .alert {
            position: relative;
            padding: .75rem 1.25rem;
            margin-bottom: 1rem;
            border: 1px solid transparent;
            border-radius: .25rem;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#dis {
            width: 28%;
        }

        label#disper {
            width: 5%;
            padding-left: 0;
            padding-right: 0;
            padding-top: 3%;
        }

        #tb_qty input.dx-texteditor-input {
            text-align: right;
        }

        #tb_Discount input.dx-texteditor-input {
            text-align: right;
        }

        #tb_qty .parsley-errors-list {
            display: none;
        }

        #tb_Discount .parsley-errors-list {
            display: none;
        }

        ol.Bu_Lnk {
            margin-top: 10px;
         
        }
         button.btn.btn-success.btn-rounded.usercontrol_create.Act_button{
            width: 113px;
            border-radius: 14px;
            font-size: 14px;
         
             margin-right: 10px;
         }
         button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 113px;
            border-radius: 14px;
            font-size: 14px;
            background: white!important;
             margin-right: 10px;
            filter: blur(0.5px);
            box-shadow: 1px 7px 25px -4px rgba(0, 0, 0, 0.4), inset 0 -8px 30px 1px rgba(255, 255, 255, 0.9), 0 -10px 15px -1px rgba(255, 255, 255, 0.6), inset 0 8px 25px 0 rgb(0 0 0 / 4%), inset 0 0 10px 1px rgba(255, 255, 255, 0.6);
         }
         button.btn.btn-success.btn-rounded.usercontrol_create.new_button svg,button.btn.btn-success.btn-rounded.usercontrol_create.new_button span{
        
           color: black;
         }
         span.bold.Mc {
            padding-left: -19px;
            margin-left: -8px;
         }

        svg.iconify {
            width: 50px;
            height: 22px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            background: #0aa344;
        }

        ol.breadcrumb {
            width: 441px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            background: #0aa344;
            font-size: 14px;
        }

         button.btn.btn-success.btn-rounded.usercontrol_create.new_button.mr {
             width: 107px;
         }

        ol.breadcrumb {
            width: 441px;
            margin-left: -19px;
        }

        .col-md-5 {
            width: 40.666667%;
        }
        img#qr {
            width: 92px;
            height: 92px;
            padding-bottom: 11px;
            float: right;
            margin-bottom: -19px;
            margin-top: -10px;
        }
        label.col-md-2.control-label.Addtype {
            margin-left: -12px;
            padding-left: 6px;
            width: 81px;
            margin-right: -18px;
        }
        .dis_none{
            display:none;
        }
       
        .text-semibold {
             font-weight: 600;
             font-size: 17px;
        }        
        .btn-success:hover {
             color: #fff!important;
             background-color: #fff!important;
             border-color: #337ab7!important;
         }
         h5{
            padding-left:2px
         }
         .row.order_div {
             margin-left: 0.4%;
              margin-right: 0.4%;
            
         }
         #visit_no:hover{
              background-color: #79af3a !important;
         }
         #Dr_comment:hover{
             background-color: #609127 !important;
             color: #fff !important;
         }
       
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
                     <li>
                                        <div id="lookup_visit_no">
                                            <input type="hidden" id="hf_visit_id">
                                        </div>
                                    </li>
        <li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <ol class="menucrumb Bu_Lnk" style="  float:right;"  >
           
        <li >
            <button class="btn btn-success  btn-rounded  usercontrol_create  new_button" type="button" onclick="GoPage('Visit');return false;">
                <span class="iconify" data-icon="ion:walk" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Visit</span></button></li>
        <li>
            <button class="btn btn-success  btn-rounded   usercontrol_create new_button" type="button" onclick="GoPage('Patient');return false;">
                <span class="iconify" data-icon="fa-solid:id-card-alt" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Patient Info</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button" type="button" onclick="GoPage('Vital');return false;">
                <span class="iconify" data-icon="el:heart-empty" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Vital Sign</span></button>
        </li>
         <li>
            <button class="btn btn-success  btn-rounded usercontrol_create new_button btn_go" type="button" onclick="GoPage('ToNo');return false;">
               <span class="iconify" data-icon="gg:eye"  data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">TONO</span></button>
        </li>
        <li>
            <button style="background-color: #337ab7!important;" class="btn btn-success  btn-rounded  usercontrol_create Act_button mr" type="button" onclick="GoPage('Medical');return false;">
                <span class="iconify" data-icon="emojione-monotone:person-in-bed" data-inline="false"></span>
                <br />
                <span class="bold Mc" data-translate="_save">Medical Record</span></button>
        </li>

        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button" type="button" onclick="GoPage('Invoice');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Invoice</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage('Certificate');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Certificate</span></button>
        </li>
      
    </ol>
    <br />
    <br />
    <br />

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->

</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">EMR </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="visitRecord_list">Medical Record </a></li>
    <%--<li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Medicine Invoice </a></li>--%>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="page-content">

        <!--Nav tabs-->

        <!--Tabs Content-->
        <div class="tab-content">
            <div id="tab_body_1" class="tab-pane fade active in">
                <div class="row" id="panel_list_background">
                   <div class="col-md-5">
                <div class="panel">
                    <div class="panel-body">
		 
                               
                                   
                                    <%--    <div class="col-md-12">
                                            <img src='<%= ResolveUrl("../../../img/platform/patient.jpg")%>' style="height: 100px" />
                                        </div>--%>

                                        <div style="cursor: pointer;" onclick="GoPatientDetail();return false;">

                                            <p class="text-uppercase text-semibold text-main">Visit Information</p>
                                            <h5 ><span data-translate="" id="lbl_patient_info"></span></h5>
                                            <h5><span data-translate="" id="lbl_visitor_info"></span></h5>
                                            <h5><span data-translate="" id="lbl_doctor_name"></span></h5>
                                            <h5><span data-translate="" id="lbl_address_info"></span></h5>
                                            <h5><span data-translate="" id="lbl_contact_info"></span></h5>
                                        </div>
                                            
                                        <div  style="cursor: pointer;" onclick="GoVitalSignDetail();return false;">
                                            <hr />
                                                <p class="text-uppercase text-semibold text-main">Vital Sign  Information</p>
                                           <%-- <h5><span data-translate="" id="lbl_pulse"></span></h5>
                                            <h5><span data-translate="" id="lbl_patient_weight"></span></h5>
                                            <h5><span data-translate="" id="lbl_patient_height"></span></h5>
                                            <h5><span data-translate="" id="lbl_temp"></span></h5>--%>
                                            <%-- <h5><span data-translate="" id="lbl_diag"></span></h5>--%>

                                                  <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>

                                            <td style="border-left-color: white;border-top-color: white;border-bottom-color: white;">
                                               
 
                                            </td>
                                             <td colspan="3" style="text-align:center">
                                               <h5><span data-translate="" >Left</span></h5>
 
                                            </td>
                                           
                                          
                                            <td colspan="3"  style="text-align:center">
                                              <h5><span data-translate="" >Right</span></h5>
 
                                            </td>
                                            
                                        </tr>
                                               <tr>

                                            <td style="border-left-color: white;border-top-color: white;">
                                            
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >SPH</span></h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >CYL</span></h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >AXIS</span></h5>
 
                                            </td>
                                           
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >SPH</span></h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >CYL</span></h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >AXIS</span></h5>
 
                                            </td>
                                        </tr>
                                         <tr>

                                            <td   style="text-align:center">
                                              <h5><span data-translate="" >Dist</span></h5>
 
                                            </td>
                                               <td id="DL_STest">
                                                
 
                                            </td>
                                             <td id="DL_CTest">
                                                
 
                                            </td>
                                              <td id="DL_ATest">
 
                                            </td> 
                                            <td id="DR_STest">
 
                                            </td> 
                                            <td id="DR_CTest">
 
                                            </td> 
                                             <td id="DR_ATest">
 
                                            </td> 
                                            
                                        </tr>
                                               <tr>

                                          <td   style="text-align:center">
                                              <h5><span data-translate="" >Read</span></h5>
                                            <td id="RL_STest">
                                                
 
                                            </td>
                                             <td id="RL_CTest">
                                                
 
                                            </td>
                                              <td id="RL_ATest">
 
                                            </td> 
                                            <td id="RR_STest">
 
                                            </td> 
                                            <td id="RR_CTest">
 
                                            </td> 
                                             <td id="RR_ATest">
 
                                            </td> 
                                        </tr>
                                         <tr>

                                              <td   style="text-align:center">
                                              <h5><span data-translate="" >Cons</span></h5>
                                              <td id="CL_STest">
                                                
 
                                            </td>
                                             <td id="CL_CTest">
                                                
 
                                            </td>
                                              <td id="CL_ATest">
 
                                            </td> 
                                            <td id="CR_STest">
 
                                            </td> 
                                            <td id="CR_CTest">
 
                                            </td> 
                                             <td id="CR_ATest">
 
                                            </td> 
                                            
                                        </tr>                          
                                  
                                  
<%--                                        <tr>
                                            <td>
                                                <strong>Allergies</strong>
                                                <small><span id="Allergies"></span></small>
                                            </td>

                                        </tr>--%>
                                    </tbody>
                                </table>
                            </div>
                                        </div>
                                 
                               
                                        <div  style="cursor: pointer;" onclick="GoPage('ToNo');return false;">
                                            <hr />
                                                          <p class="text-uppercase text-semibold text-main">TONO Data  Information</p>
                                         <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                     
                                               <tr>

                                            <td style="border-left-color: white;border-top-color: white;">
                                            
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center">1<sup>st</sup>(mmHg)</span> </h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center">2<sup>nd</sup>(mmHg)</span> </h5>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center">Avg </span> </h5>
 
                                            </td>
                                           
                                            <td   style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center">Result </span> </h5>
 
                                            </td>
                                            
                                        </tr>
                                         <tr>

                                            <td   style="text-align:center">
                                               <h5> <span  data-translate="" >R :</span> </h5>
 
                                            </td>
                                             <td style="text-align:center">
                                                <h5> <span  data-translate=""  style="text-align:center" id="1RTono"></span> </h5>
 
                                            </td>
                                             <td style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center" id="2RTono"></span> </h5>
 
                                            </td> 
                                            <td style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center" id="RTonoAvg"> </span> </h5>
 
                                            </td>
                                            <td style="text-align:center">
                                            <h5> <span  data-translate=""  style="text-align:center" id="RTonoResult"> </span> </h5>
 
                                            </td>
                                          
                                        </tr>
                                         <tr>

                                              <td   style="text-align:center">
                                            <h5> <span  data-translate="" >L :</span> </h5>
                                             <td style="text-align:center">
                                                <h5> <span  data-translate=""  style="text-align:center" id="1LTono"></span> </h5>
                                            </td>
                                             <td style="text-align:center">
                                                <h5> <span  data-translate=""  style="text-align:center" id="2LTono"></span> </h5>
 
                                            </td> 
                                            <td style="text-align:center">
                                              <h5 > <span  data-translate=""  style="text-align:center"  id="LTonoAvg"> </span> </h5>
 
                                            </td>
                                            <td style="text-align:center">
                                              <h5> <span  data-translate=""  style="text-align:center" id="LTonoResult"> </span> </h5>
 
                                            </td>
                                           
                                        </tr>                          
                                        
                                    </tbody>
                                </table>
                            </div>
                                            <%-- <h5><span data-translate="" id="lbl_diag"></span></h5>--%>
                                        </div>
                                    <%-- <label for="tb_patient_no" class="col-md-1 control-label " id="lbl_patient_no" style="text-align: right">Visit No</label>--%>

                               

                                  
                        </div>
 </div>
            </div>
       
            <div class="col-md-7">
               
                        <div class="row">
                          
				<div class="panel">
                     <div class="panel-body">
      <div class="row dis_none">
                                    <div class="col-md-4">
                                        <div id="complaint_show_form" >
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddComplaint();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Complaint (<span class="acceptCount">0</span>)                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_complaint"></div>
                                        </div>
                                    </div>

                                    <div class="col-md-4">
                                        <div id="physical_exam_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddExam();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                            <span data-translate="_issuenote" class="modal-title">Physical Exam (<span class="acceptExamCount">0</span>)                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_physical_exam"></div>
                                        </div>
                                    </div>

                                    <div class="col-md-4">
                                        
                                    </div>
                                </div>
                              

                                <div class="row dis_none">
                                    <div class="col-md-4">
                                        <div id="progress_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddProgress();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Progress Note (<span class="acceptProgCount">0</span>)
                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_progress_note"></div>

                                        </div>
                                            <div id="medical_history_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;float:left"
                                                onclick="AddMedicalHistory();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                             <p  style="float:left;padding-left:3px" class="text-uppercase text-semibold text-main">Medical History (<span class="acceptMedicalHistoryCount">0</span>)
                                               
                                          </p>
                                            
                                            <br />
                                            <br />
                                            <div id="gv_medical_history"></div>

                                        </div>
                                    </div>

                                    <div class="col-md-4">
                                        <div id="family_history_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddFamilyHistory();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Family History (<span class="acceptFamHistoryCount">0</span>)
                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_family_history"></div>

                                        </div>

                                    </div>

                                    <div class="col-md-4">
                                        <div id="social_history_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddSocialHistory();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Social History (<span class="acceptSocialHistoryCount">0</span>)
                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_social_history"></div>

                                        </div>

                                    </div>
                                </div>

                              
                                <div class="row dis_none">
                                    <div class="col-md-4">
                                        <div id="diagnosis_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddDiagnosis();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Diagnosis History (<span class="acceptDiagnosisCount">0</span>)
                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_diagnosis"></div>

                                        </div>

                                    </div>

                                    <div class="col-md-4">
                                        <div id="allergies_show_form">
                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddAllergies();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                                   <span data-translate="_issuenote" class="modal-title">Allergies Note (<span class="acceptAllergiesCount">0</span>)
                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_allergies"></div>

                                        </div>

                                    </div>

                                    <div class="col-md-4">
                                    

                                    </div>
                                </div>

                             <div class="row">
                                 
                                 <div id="serviceType_show_form">
                                     <div class="btn btn-success" id="service_type" style="cursor: pointer; float: left;"
                                         onclick="AddServiceType();return false;">
                                         <i class="btn-label ion-plus-round"></i>
                                     </div>
                                     <span data-translate="_issuenote" class="modal-title" style="margin-left: 10px">Service Type (<span class="serviceTypeCount">0</span>)                                               
                                     </span>
                                     <br />
                                     <br />
                                     <div id="gv_service_type"></div>
                                 </div>
                             </div>
                         <br />
                         
                         <div class="row ">
                                   
                                     <div id="doc_comment_show_form">
                                            <div class="btn btn-success" id="Dr_comment" style="cursor: pointer;float:left;"
                                                onclick="AddComment();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                            <span data-translate="_issuenote" class="modal-title" style="margin-left:10px">Doctor Comment (<span class="acceptComCount">0</span>)                                               
                                            </span>
                                            <br />
                                            <br />
                                            <div id="gv_doc_comment"></div>
                                        </div>
                                     </div>

                                <hr />

                         <fieldset>
                             <legend style="font-size: 16px; font-weight: 700; font-family: 'Pyidaungsu';">Gallery:</legend>
                             <div class="col-md-12 ">
                                 <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                             </div>
                         </fieldset>
  </div>
                            </div>
                </div>
            </div>
        </div>
    </div>

            </div>
      </div>                                
     
       <hr />
 <div class="row order_div" >

            <div class="col-md-4">
                                          <div class="panel">
                     <div class="panel-body">
                                        <div class="btn btn-success" style="cursor: pointer;display:none"
                                            onclick="AddNewMedicine()"><%--AddNewOrder('no')--%>
                                            <i class="btn-label ion-plus-round"></i>
                                        </div>
                                        <%--<span data-translate="_issuenote" class="modal-title">Medicine</span>--%>
                          <p class="text-uppercase text-semibold text-main">Add Medicine</p>
                                        <div class="tab-content">
                                            <div id="tab_body-new_order_item" class="tab-pane fade active in">
                                                <div class="row" id="panel_list_background_New_order_Item">
                                                    <div class="col-md-12">
                                                        <div class="panel" style="padding: 10px;">
                                                            <div class="panel-body">
                                                                <div class="row">
                                                                    <input type="hidden" id="tb_item_id" value="" />
                                                                    <form class="form-horizontal" id="Form_detail2">
                                                                        <div class="form-group" style="display:none">
                                                                            <label for="tb_order" class="col-md-2 control-label" data-translate="OrderNo">Order<span style="color: red">&nbsp;*</span></label>
                                                                            <div class="col-md-10">
                                                                                <div id="lookup_order">
                                                                                </div>
                                                                                <input type="text" id="hf_order" >
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group">
                                                                            <label for="tb_item" class="col-md-2 control-label" data-translate="Item">Item<span style="color: red">&nbsp;*</span></label>
                                                                            <div class="col-md-10">
                                                                                <div id="lookup_item">
                                                                                </div>
                                                                                <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item ' style="display: none;" required>
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group" id="warning" style="display: none;">

                                                                            <div class="alert alert-warning" role="alert" id="note">
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group">
                                                                            <label for="tb_unit" class="col-md-2 control-label" data-translate="Unit">Unit</label>
                                                                            <div class="col-md-10" id="the_itemgroup_form">
                                                                                <div id="lookup_itemunit"></div>
                                                                                <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group" style="display: none">
                                                                            <label for="tb_price" style="display: none" class="col-md-2 control-label" data-translate="Price">Price</label>
                                                                            <div class="col-md-4">
                                                                                <input type="text" style="display: none" class="form-control" id="tb_price" placeholder="Price" style="text-align: right" readonly>
                                                                            </div>

                                                                        </div>

                                                                        <div class="form-group">
                                                                            <label for="tb_qty" class="col-md-2 control-label" data-translate="Qty">Qty</label>
                                                                            <div class="col-md-4">
                                                                                <div id="tb_qty"></div>
                                                                                <input type="hidden" id="hf_qty_id">
                                                                                <%-- <input type="text" class="form-control" id="tb_qty" placeholder="Enter Qty" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">--%>
                                                                            </div>
                                                                            <label for="tb_cost" class="col-md-2 control-label" style="display: none" data-translate="Cost">Cost</label>
                                                                            <div class="col-md-4" style="display: none">
                                                                                <input type="text" class="form-control" id="tb_cost" placeholder="Cost" style="text-align: right" readonly>
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group" style="display:none">
                                                                            <label for="dtp_add_on" class="col-md-2 control-label   Addtype">Add Type</label>
                                                                            <div class="col-md-10">
                                                                                <div id="lookup_addtype"></div>
                                                                                <input type="text" id="hf_addtype_id" style="display: none;" />

                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group">
                                                                            <label for="hf_price_id" style="display: none" class="col-md-2 control-label" data-translate="Discount">Discount</label>
                                                                            <div class="col-md-3" id="dis" style="display: none">

                                                                                <div id="tb_Discount"></div>
                                                                                <%--<input type="text" class="form-control" id="tb_Discount" placeholder="Enter Disc" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">--%>
                                                                            </div>
                                                                            <label for="hf_price_id" style="display: none" class="col-md-1 control-label" id="disper">%</label>
                                                                            <input type="text" style="display: none" id="hf_price_id" style="display: none">
                                                                            <label for="tb_amount" style="display: none" class="col-md-2 control-label" data-translate="Amount">Amount</label>
                                                                            <div class="col-md-4" style="display: none">
                                                                                <input type="text" class="form-control" id="tb_amount" placeholder="Amount" style="text-align: right" readonly>
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group">

                                                                            <label for="tb_stock_remark" class="col-md-2 control-label" data-translate="StockRemark">Balance Remark</label>
                                                                            <div class="col-md-10">
                                                                                <textarea class="form-control" rows="1" id="tb_stock_remark" placeholder="Balance Remark" readonly></textarea>
                                                                            </div>
                                                                        </div>

                                                                        <div class="form-group">

                                                                            <label for="tb_dosage_remark" class="col-md-2 control-label" data-translate="Remark">Dosage Remark</label>
                                                                            <div class="col-md-10">
                                                                                <textarea class="form-control" rows="3" id="tb_dosage_remark" placeholder="Dosage Remark" ></textarea>
                                                                            </div>
                                                                        </div>
                                                                        <br />
                                                                        <div class="form-group">
                                                                            <div class="col-md-4"></div>
                                                                            <label class="col-md-4">
                                                                                <button type="button" class="btn btn-success btn-block" onclick="Save_medicine_item(); return false;">Save</button>
                                                                            </label>
                                                                            <label class="col-md-4">
                                                                                <button type="button" class="btn btn-info btn-block" onclick="NewMedicineItem(); return false;">New</button>
                                                                            </label>
                                                                            <label style="display:none">
                                                                                <button type="button" class="btn btn-primary btn-block" onclick="DeleteMedicineItemConfirmation(); return false;"><i class="btn-label ion-trash-b"></i></button>
                                                                            </label>
                                                                        </div>

                                                                        <div class="form-group">
                                                                            <label for="tb_note" class="col-md-2 control-label"></label>
                                                                            <div class="col-md-10">
                                                                                <small><span id="lbl_addon"></span></small>
                                                                                <br />

                                                                            </div>
                                                                        </div>


                                                                    </form>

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
    <div class="col-md-8">
      <div class="panel">
                     <div class="panel-body">
                                        <div id="order_item_show_form">

                                            <span data-translate="_issuenote" class="modal-title">Medicine Item List (<span class="acceptMedicineItemCount">0</span>)
                                               
                                            </span>
                                            <%--<br />
                                            <br />--%>
                                            <div id="gv_order_item" style="min-height: 450px"></div>

                                        </div>

                                    </div>

          </div></div>

                             
    
</div>
                
<%--    <div id="page-content1" >
        <div class="panel">
            <div class="panel-heading" id="tital_vitals">
                <h4 class="modal-title"><span data-translate="VitalSign">Vital Sign List<span id="VisitNoTitle"></span></span></h4>
            </div>
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class="dx-viewport demo-container" id="panel_list_background1" >
                            <div id="gridContainer"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>--%>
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
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" id="visit_no" onclick="Load_search_visit_List(); return false;">Search <i class="ion-search"></i></button>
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


    <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search">
        <div id="panel_list_background4"></div>
        <div class="panel">

            <div class="panel-body" id="item-panel" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="ItemNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_search"></div>
                                </div>
                                
                                <div class="col-md-3" style="display:none">
                                    <label for="hf_status" class="col-md-1 control-label" data-translate="">Category</label>
                                    <input type="hidden" id="hf_itemgrouptype">
                                    <div id="lookup_itemgrouptype"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_ItemSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    
    <%--   End:: Item Search Panel--%>
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../../plugins/lobibox-master/dist/js/lobibox.js") %>'></script>

    <script src='<%=ResolveUrl("../../../js/jquery.classyqr.min.js") %>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>

    <script src='<%= ResolveUrl("pageVisitRecordDetail.js")%>'></script>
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
