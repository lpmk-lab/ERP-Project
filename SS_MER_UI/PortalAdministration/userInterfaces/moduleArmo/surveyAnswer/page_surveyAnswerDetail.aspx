<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmo/master/FullFrameMaster_Armo.master" AutoEventWireup="true" CodeBehind="page_surveyAnswerDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmo.surveyAnswer.page_surveyAnswerDetail" %>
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
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSurveyAnswer();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        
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
    <div id="page-title">
        <h1 class="page-header text-overflow"> <span class="iconify" data-icon="raphael:page" data-inline="false"></span>&nbsp;Survey Answer
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CMS</a></li>
        <li><a href="surveyAnswer_list">Survey Answers </a></li>
        <li class="active">Survey Answer Form</li>

    </ol>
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
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="Survey Answer Detail">Survey Answer - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                 <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="MobileID">Mobile ID</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_mobile" placeholder="Fill Mobile ID" data-parsley-required-message='Require  Mobile ID.' required>
                                    </div>
                                </div>

                                                                              
                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="CustomerName">Customer Name</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_custName" placeholder="Customer Name">
                                    </div>
                                

                                    <label for="" class="col-md-2 control-label" data-translate="CustomerPhone" style="text-align:right">Customer Phone</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_custPhone" placeholder="Customer Phone">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label class="col-md-2 control-label Tools_Label" id="lbl_survey"><mark>Question</mark><span style="color: red">&nbsp;*</span></label>                                  
                                    <div class="col-md-10" id="the_survey_form">                                      
                                        <div id="lookup_question_name"></div>
                                        <input type="text" id="hf_question" data-parsley-required-message='Choose Question.' required/>                                 
                                    <div class="col-md-1">
                                         <div  id="div_survey_control_popup" style="display: none;">
                                         <div class="btn-group">
                                             <button class="btn btn-primary" onclick="GoSurveyDetail(); return false;"><i class=" ion-plus-round"></i>&nbsp;New</button>
                                           <button class="btn btn-success" onclick="Load_Survey_List();  return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>                                         
                                        </div>
                                </div>
                                </div>
                                 </div>
                                </div>

                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="AnswerA">Answer A</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_ansA" placeholder="Answer A"></textarea>
                                        <%--<input type="text" class="form-control" id="tb_ansA" placeholder="Answer A">--%>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="AnswerB">Answer B</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_ansB" placeholder="Answer B"></textarea>
                                        <%--<input type="text" class="form-control" id="tb_ansB" placeholder="Answer B">--%>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="AnswerC">Answer C</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_ansC" placeholder="Answer C"></textarea>
                                        <%--<input type="text" class="form-control" id="tb_ansC" placeholder="Answer C">--%>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="AnswerD">Answer D</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_ansD" placeholder="Answer D"></textarea>
                                        <%--<input type="text" class="form-control" id="tb_ansD" placeholder="Answer D">--%>
                                    </div>
                                </div>
                              

                                <div class="form-group">
                                    <label for="tb_note" class="col-md-2 control-label" data-translate="Remark">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_note" class="col-md-2 control-label"></label>
                                    <div class="col-md-9">
                                        <small><span id="lbl_created"></span></small>
                                        <br />
                                        <small><span id="lbl_modified"></span></small>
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
    <script src='<%= ResolveUrl("page_surveyAnswerDetail.min.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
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
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>
