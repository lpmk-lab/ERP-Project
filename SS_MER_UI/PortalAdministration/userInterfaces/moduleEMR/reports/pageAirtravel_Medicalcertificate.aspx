<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageAirtravel_Medicalcertificate.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageAirtravel_Medicalcertificate" %>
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
}.btnAvsearch{
            width:65px;
            margin-left:13px;
            margin-right:13px;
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
 .invoice-text {
    margin-top: -8px;
}
 .invoice-bill.row {
    margin-top: -33px;
}td.left {
    padding-left: 24px;
}#container .invoice-summary tbody > tr > td {
     vertical-align: top;
}.vitalitem {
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
 h4.h2.text-uppercase.text-thin.mar-no.text-primary {
    text-align: center;
    /* margin-right: -18px; */
    padding-right: 48px;
    padding-top: 14px;
}
 #container .invoice-total {
    max-width: 493px;
    float: right;
}
 #img_smart {
    vertical-align: middle;
    width: 180px;   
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
                              
                                <div class=" invoice-logo"  >
                                    <img src='<%= ResolveUrl("../../../img/platform/SMART-Logo-v3.jpg")%>' id="img_smart"> 
                                </div>
                         
                                </div>
                             <div class="invoice-text">
                                <h4 class="h4 text-uppercase text-thin mar-no text-primary" style="font-weight:bold">Medical Certificate of Fitness For Air Travel</h4>
                            </div>
                        </div>

                        <div class="invoice-bill row">
                            <div class="col-sm-6 text-xs-center ]" >
                                   <table class="invoice_detail_left">
                                    <tbody>
                                        <tr class='left'>
                                            <td class="text-main text-bold">Patient Name     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right text-info text-bold" style="text-align:left"><span id="patient_name"></span></td>
                                        </tr>
                                        <tr  class='left'>
                                            <td class="text-main text-bold">Contact No     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align:left"><span id="Contact"></span></td>
                                        </tr  >
                                        <tr  class='left'>
                                            <td class="text-main text-bold">Age  </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align:left"><span id="age"></span></td>
                                        </tr>
                                   
                                    </tbody>
                                </table>

                            </div>
                            <div class="col-sm-6 text-xs-center">
                                <table class="invoice-details">
                                    <tbody>
                                        <tr>
                                            <td class="text-main text-bold">	Passport No     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right text-info text-bold" style="text-align:left"><span id="Passport_no"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Hospital No     </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align:left"><span id="Hospital"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main text-bold">Medical Condition </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right" style="text-align:left"><span id="Medical_condition"></span></td>
                                        </tr>
                                
                                    </tbody>
                                </table>
                            </div>
                             
                        </div>
                       
                    <div class="row " >
                            <div class="col-lg-12 table-responsive">
                                <table class="table table-bordered invoice-summary">

                                    <tbody>
                                        <tr>
    <th>MEDICAL PRACTITIONER’S DECLARATION</th>

    <th>&nbsp; &#10003; &nbsp; &nbsp; &nbsp;Yes</th>
      <th>&nbsp; &#10003; &nbsp; &nbsp; &nbsp;No</th>
  </tr>
                                        <tr>

                                    <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" >  	The patient needs air ambulance. (If "YES", skip the other boxes)</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                             
                                            </td>
                                              <td style="width:15%"  class="selector">
                                            
                                            </td>
                                            </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">


                                        <div  style="float:left" > 	The patient is able to walk unaided.</div>
                                   
                                            </td>
                                              <td style="width:15%"  class="selector">
                                            
                                            </td>
                                              <td style="width:15%"  class="selector">
                                               
                                            </td>
                                                     
                                                </tr>
                                        

                                           <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	The patient is able to sit upright unassisted.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                               
                                            </td>
                                              <td style="width:15%"  class="selector">
                                          
                                            </td>
                                                       </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" >  	The patient’s condition is not contagious/infectious.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                              
                                            </td>
                                              <td style="width:15%"  class="selector">
                                            
                                            </td>
                                                       </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" >  	The patient does not require oxygen support.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                               
                                            </td>
                                              <td style="width:15%"  class="selector">
                                            
                                            </td>
                                                       </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	Travel Companion required.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                              
                                            </td>
                                              <td style="width:15%"  class="selector">
                                          
                                            </td>
                                                       </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	Wheelchair required.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                            
                                            </td>
                                              <td style="width:15%"  class="selector">
                                         
                                            </td>
                                                       </tr>
                                        <tr>
                                                <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	Stretcher required.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                               
                                            </td>
                                              <td style="width:15%"  class="selector">
                                               
                                            </td>
                                                      </tr>
                                        <tr>

                                        <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	The patient needs priority boarding.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                            
                                            </td>
                                              <td style="width:15%"  class="selector">
                                        
                                            </td>
                                                       </tr>
                                        <tr>
                                            <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	The patient needs privilege lounge.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                            
                                            </td>
                                              <td style="width:15%"  class="selector">
                                           
                                            </td>
                                                       </tr>
                                        <tr>
                                            <td style="width:70%">
                                           
                                         <div class="vitalitem">
                                        <div  style="float:left" > 	The patient needs Business Class.</div>
                                   
                                            </td>
                                              <td style="width:15%" class="selector">
                                              
                                            </td>
                                              <td style="width:15%"  class="selector">
                                             
                                            </td>
                                                    
                                        
                                        </tr>
                                      
                                    </tbody>
                                </table>
                            </div>
                        </div>
                     <br />
                        <div class="row">
                            <div class="col-lg-12 table-responsive">
                           <b>   I hereby declare that the passenger is currently stable and fit to travel by air.</b>
                            </div>
                        </div>
                    
                       
                        <br />

                        <div class="clearfix">
                            <table class="table invoice-total">
                                <tbody>
                             
                                    <tr>
                                        <td><strong>Medical Practitioner’s Name & Signature :</strong></td>
                                        <td style="text-align:left"  class="text-bold h4"><span id="doctorname"></span></td>
                                    </tr>
                                         <tr>
                                        <td><strong>Registration Number:</strong></td>
                                        <td style="text-align:left"  class="text-bold h4"><span id="reg_number"></span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Contact Number:</strong></td>
                                        <td style="text-align:left"  class="text-bold h4"><span id="contact_number"></span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Date :</strong></td>
                                        <td class="text-bold h4"><span id="PrintDate"></span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>



                      

                        <div class="well well-sm">
                            <p class="text-bold text-main text-uppercase">Notes &amp; Information</p>
                            <p>If you are resident in additional countries, you can ask your airline or agency directly, and they will direct you.</p>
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
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i> Print certificate </a>
                            <a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                        <a href="#" onclick="GotoCertificateRecord(); return false;" class="btn btn-warning btn-lg btn-block certificate">Go to Certificate</a>
         <%--               <a href="#" onclick="GotoVital(); return false;" class="btn btn-warning btn-lg btn-block vital">Go to Vital Sign</a>--%>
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
    <script src='<%= ResolveUrl("pageAirtravel_Medicalcertificate.js")%>'></script>
</asp:Content>

