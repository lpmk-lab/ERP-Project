<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageLettersPeport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageLettersPeport" %>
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
      img#img_smart {
    width: 154px;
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
 /*span.body_text {
    padding: 42px;
}*/
 #watermark
{ 
  position: fixed;
  bottom: 30%;
  right: 28%;
  opacity: 0.1;
  color: black;

  height: 50%;
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
 @media (min-width: 1200px) {
      #watermark
{ 
  position: fixed;
  bottom: 50%;
  right: 20%;
  opacity: 0.1;
  color: black;

  height: 50%;
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
 }
    @media (min-width: 2000px) {
             img#img_smart {
    width: 154px;
}
        }
    #container .invoice-masthead {
    
     margin-bottom: 0px!important;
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
                                    <div class="Img" style="width: 22%;float: left;padding-top: 26px;padding-left: 10px;">
                                    <img src='<%= ResolveUrl("../../../img/STD_Report.jpg")%>' id="img_smart">
                                     </div>
                                      <div class="Titel" style="width: 75%; float: left; padding-top:5%">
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
                        
                             <div style="margin-bottom: 42px;margin-top:10px" >
                                  
                                           <h4 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight:bold;text-align:center" id="Title"></h4>
                                <%--<h4 class="h3 text-uppercase text-thin mar-no text-primary" style="font-weight:bold" id="Title"></h4>--%>
                            </div>
                        <div class="invoice-bill row" id="Body">                      
                             
                        </div >
                          <img src='<%= ResolveUrl("../../../img/free patient.jpg")%>' id="results" style="display:none">
                                                          
                        <br />


                 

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
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i> Print </a>
                            <a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                        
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
    <script src='<%= ResolveUrl("pageLettersPeport.js")%>'></script>
</asp:Content>
