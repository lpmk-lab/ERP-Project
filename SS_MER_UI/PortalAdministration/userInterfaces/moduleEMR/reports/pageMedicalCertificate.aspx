<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMedicalCertificate.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageMedicalCertificate" %>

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
        #container .invoice-masthead {

            margin-bottom: 20px!important;
}

        @media print {
            .Img{
                width:22% 
            }
            .Titel{
                width:75% 
            }


        }
            @media (min-width: 2000px) {
             .Img {
    width: 16%;
}
        }
               .table-h6{
                margin:0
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
                           
                            <div class="invoice-brand" style="white-space: nowrap">
                                <div class="invoice-logo">
                                    <div class="Img" style="width: 26%;float: left;padding-top: 26px;padding-left: 10px;">
                                    <img src='<%= ResolveUrl("../../../img/STD_Report.jpg")%>' id="img_smart">
                                     </div>
                                      <div class="Titel" style="width: 74%; float: left; padding-top:5%">
                                            <h4 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight:bold;" > San Thaw Dar (Hospital)</h4><n></n>
                                            <pre class="h6 text-uppercase text-thin mar-no text-primary" style="font-weight:bold;line-height:17px;background: #fefeff;border: 0pc;padding:2px  0px 0px 0px" > - အမှတ်(၂)၊ လမ်းသစ်ရိပ်သာ ၊ဘုန်းကြီးလမ်း၊ လမ်းမတော်မြို့နယ်၊ ရန်ကုန်မြို့။
 - ဖုန်း၊ 09-8616909, 09-449234234 ,09-448234234,09 - 448345345,09-424794621
 - တိုက်အမှတ်(ဘီ-၄)၊အခန်း(ဘီ-၁)၊ သမိုင်းလမ်းဆုံ၊ ရန်ကုန်အင်းစိန်လမ်းမကြီး၊ အမှတ်(၃)ရပ်ကွက်၊
   မရမ်းကုန်းမြို့နယ်၊ရန်ကုန်မြို့ ။
 - ဖုန်း၊ 09-8616909၊ 09-424794621 ဘိုကင်တင်ရန် ဖုန်း၊ 09-454863365
</pre>
                                          
                                          </div>
                                    
                                </div>
                            </div>
                        
                        </div>
                        
                             <div style="margin-bottom: 42px;margin-top:10px;" >
                                  
                                           <h4 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight:bold;text-align:center;display:none;"> Medical Certifcate</h4>
                                <%--<h4 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight:bold" id="Title"></h4>--%>
                            </div>

                        <div class="invoice-bill row">
                            <div class="col-sm-6 text-xs-center">
                                <address>
                                    <strong class="text-main">Patient Name :&nbsp;</strong>

                                    <span id="patient_name"></span>
                                    <br>
                                    <strong class="text-main">Patient No </strong><span id="patient">:&nbsp;</span> <span id="Patientno"></span>
                                    <br>
                                    <strong class="text-main">Age</strong> <span id="agew">:&nbsp;</span> <span id="age"></span>
                                    <br />
                                    <strong class="text-main">Address</strong> <span id="address">:&nbsp;</span> <span id="addreS"></span><span>,</span><span id="patientPhNo"></span>
                                    
                                    <table class="invoice-details">
                                        <%--                                     <table  class="invoice-details">
                                    <tbody>
                                        <tr>
                                            <td class="text-main text-bold">Patient Name: </td>
                                            <td class="text-right  text-bold"><span id="patient_name"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Patient No:</td>
                                            <td class="text-right"><span class=""><span id="Patientno"></span></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Age:</td>
                                            <td class="text-right"><span id="age"></span></td>
                                        </tr>
                                    </tbody>--%>
                                    </table>
                                </address>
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
                                            <td class="text-main text-bold">Status     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align: left"><span class="badge badge-success"><span id="status"></span></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Visit Date </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right"><span id="visit_date"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                 <%--       <div class="row">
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
                                                    <div ><span id="Temperature"></span></div>
                                                </div>

                                            </td>


                                            <td style="width: 10%">

                                                <div class="vitalitem">
                                                    <div><span id="Bp"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div ><span id="Pulse"></span></div>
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
                                                    <div ><span id="Weight"></span></div>
                                                </div>
                                            </td>
                                            <td style="width: 10%">
                                                <div class="vitalitem">
                                                    <div ><span id="Pain"></span></div>
                                                </div>
                                            </td>

                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>--%>

                        <div class="row">
                            <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>

                                            <td>
                                                <strong>Vital Sign </strong>
                                                  <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>

                                            <td style="border-left-color: white;border-top-color: white;border-bottom-color: white;">
                                               
 
                                            </td>
                                             <td colspan="3" style="text-align:center">
                                               <h6 class="table-h6"><span data-translate="" >Left</span></h6>
 
                                            </td>
                                           
                                          
                                            <td colspan="3"  style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >Right</span></h6>
 
                                            </td>
                                            
                                        </tr>
                                               <tr>

                                            <td style="border-left-color: white;border-top-color: white;">
                                            
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >SPH</span></h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6" ><span data-translate="" >CYL</span></h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >AXIS</span></h6>
 
                                            </td>
                                           
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >SPH</span></h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >CYL</span></h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >AXIS</span></h6>
 
                                            </td>
                                        </tr>
                                         <tr>

                                            <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >Dist</span></h6>
 
                                            </td>
                                               <td >
                                                 <h6 class="table-h6"  style="text-align:center" > <span  data-translate="" id="DL_STest"></span> </h6>
 
                                            </td>
                                             <td >
                                                  <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="DL_CTest"></span> </h6>
 
                                            </td>
                                              <td >
                                             <h6 class="table-h6" style="text-align:center"> <span  data-translate=""   id="DL_ATest"></span> </h6>
                                            </td> 
                                            <td >
                                              <h6 class="table-h6" style="text-align:center"> <span  data-translate=""   id="DR_STest"></span> </h6>
                                            </td> 
                                            <td >
                                             <h6 class="table-h6" style="text-align:center" > <span  data-translate=""  id="DR_CTest"></span> </h6>
                                            </td> 
                                             <td >
                                                 <h6 class="table-h6" style="text-align:center" > <span  data-translate=""  id="DR_ATest"></span> </h6>
                                            </td> 
                                            
                                        </tr>
                                               <tr>

                                          <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >Read</span></h6>
                                            <td >
                                                  <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="RL_STest"></span> </h6>
 
                                            </td>
                                             <td >
                                                
                                                <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="RL_CTest"></span> </h6>
                                            </td>
                                              <td >
                                                  <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="RL_ATest"></span> </h6>
                                            </td> 
                                            <td >
                                              <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""   id="RR_STest"></span> </h6>
                                            </td> 
                                            <td >
                                                 <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="RR_CTest"></span> </h6>
                                            </td> 
                                             <td >
                                                <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="RR_ATest"></span> </h6>
                                            </td> 
                                        </tr>
                                         <tr>

                                              <td   style="text-align:center">
                                              <h6 class="table-h6"><span data-translate="" >Cons</span></h6>
                                              <td >
                                                 <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="CL_STest"></span> </h6>
 
                                            </td>
                                             <td >
                                                
                                                  <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="CL_CTest"></span> </h6>
                                            </td>
                                              <td>
                                                    <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""   id="CL_ATest"></span> </h6>
                                            </td> 
                                            <td >
                                                <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""   id="CR_STest"></span> </h6>
                                            </td> 
                                            <td >
                                                  <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  style="text-align:center"  id="CR_CTest"></span> </h6>
                                            </td> 
                                             <td >
                                                <h6 class="table-h6"  style="text-align:center"> <span  data-translate=""  id="CR_ATest"></span> </h6>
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
                                            </td>

                                        </tr>
                                         <tr>
                                            <td>
                                                <strong>TONO Data</strong>
                                                <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                     
                                               <tr>

                                            <td style="border-left-color: white;border-top-color: white;">
                                            
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center">1<sup>st</sup>(mmHg)</span> </h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center">2<sup>nd</sup>(mmHg)</span> </h6>
 
                                            </td>
                                            
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center">Avg </span> </h6>
 
                                            </td>
                                           
                                            <td   style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center">Result </span> </h6>
 
                                            </td>
                                            
                                        </tr>
                                         <tr>

                                            <td   style="text-align:center">
                                               <h6 class="table-h6"> <span  data-translate="" >R :</span> </h6>
 
                                            </td>
                                             <td style="text-align:center">
                                                <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="1RTono"></span> </h6>
 
                                            </td>
                                             <td style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="2RTono"></span> </h6>
 
                                            </td> 
                                            <td style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="RTonoAvg"> </span> </h6>
 
                                            </td>
                                            <td style="text-align:center">
                                            <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="RTonoResult"> </span> </h6>
 
                                            </td>
                                          
                                        </tr>
                                         <tr>

                                              <td   style="text-align:center">
                                            <h6 class="table-h6"> <span  data-translate="" >L :</span> </h6>
                                             <td style="text-align:center">
                                                <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="1LTono"></span> </h6>
                                            </td>
                                             <td style="text-align:center">
                                                <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="2LTono"></span> </h6>
 
                                            </td> 
                                            <td style="text-align:center">
                                              <h6 class="table-h6" > <span  data-translate=""  style="text-align:center"  id="LTonoAvg"> </span> </h6>
 
                                            </td>
                                            <td style="text-align:center">
                                              <h6 class="table-h6"> <span  data-translate=""  style="text-align:center" id="LTonoResult"> </span> </h6>
 
                                            </td>
                                           
                                        </tr>                          
                                        
                                    </tbody>
                                </table>
                            </div>
                                            </td>

                                        </tr>
                                         <tr>
                                            <td>
                                                <strong>Doctor Comment</strong>
                                                <small><span id="DoctorComt"></span></small>
                                            </td>

                                        </tr>                                    
                                        <tr>
                                            <td>
                                                <strong>Service Type</strong>
                                                <small><span id="Medication"></span></small>
                                                <strong>Medicine</strong>
                                                <small><span id="Treatment"></span></small>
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

                        <div class="clearfix">
                            <table class="table invoice-total">
                                <tbody>
                                    <tr style="display:none">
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
                        <%--    <a href="#" onclick="GotoInPatientReport(); return false;" class="btn btn-success btn-lg btn-block">In Patient Report</a>
                            <a href="#" onclick="GotoODPecord(); return false;" class="btn btn-success btn-lg btn-block">Go to OPD record</a>--%>
                            <a href="#" onclick="GotoAIRCer(); return false;" class="btn btn-success btn-lg btn-block">Go to Air Travel Certificate</a>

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
    <script src='<%= ResolveUrl("pageMedicalCertificate.js")%>'></script>
</asp:Content>
