<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSysCompany.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.systemCompany.pageSysCompany" %>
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
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveCompany();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       <%-- <li>
            <button style="display: none;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
        </li>
        <li>
            <button style="display: none;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>

        <li>
             <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_close">Refresh</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Company</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">SYSTEM Module </a></li>
        <%--<li><a href="syssetting"> Setting </a></li>--%>
        <li class="active">Company Detail Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
      <div class="row">
            <div class="col-md-12">
                 <div class="panel">
                <div class="panel-body">
                    <div class="panel">
                       
                            <div class="tabs-container" id="tab-main">
                                <!--Panel heading-->
                                <div class="panel-heading">
                                    <h4 class="modal-title"><span data-translate="ProgramDetail"> Company - Detail Information </span></h4>

                                </div>
                              
                                <div class="panel-body">
                                 
                             <form class="form-horizontal" id="Form_detail">
                                 <input type="hidden" id="tb_id" value="" />

                                 
                                  <div class="form-group">
                                 <label for="tb_company_name" class="col-md-2 control-label">Company Name</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_company_name" placeholder="Enter Company Name" data-parsley-required-message='Please Enter Company Name' required>
                                </div>

                               <label for="tb_company_code" class="col-md-2 control-label">Company Code</label>
                                   <div class="col-md-3">
                                     <input type="text" class="form-control" id="tb_company_code" placeholder="Code" data-parsley-required-message='Please Enter Company Code' required>
                                 </div>
                          </div>

                            <div class="form-group">
                                 <label for="tb_branch" class="col-md-2 control-label">Branch Info</label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control" id="tb_branch" placeholder="Enter Branch Information" />
                                </div>
                            </div>
                                 
                           
                            <div class="form-group">
                                 <label for="tb_contact_info" class="col-md-2 control-label">Contact Info</label>
                                <div class="col-md-9">
                                    <textarea class="form-control" rows="3" placeholder="Enter Contact Information" id="tb_contact_info"></textarea>
                                </div>
                            </div>

                                 <div class="form-group">
                                 <label for="tb_tax" class="col-md-2 control-label">Tax</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_tax" placeholder="Enter tax amount" style="text-align: right;" onkeypress="return NumberExpressionWithoutSign(event.key)"/>
                                </div>
                            </div>

                             <div class="form-group">
                                 <label for="tb_remark" class="col-md-2 control-label">Remark</label>
                                <div class="col-md-9">
                                    <textarea class="form-control" rows="3" placeholder="Enter remark" id="tb_remark"></textarea>
                                </div>
                            </div>

                             <div class="form-group">
                                 <label for="tb_email_client" class="col-md-2 control-label">Email Client</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_email_client" placeholder="Enter Email">
                                </div>

                               <label for="tb_email_port" class="col-md-2 control-label">Email Client Port</label>
                                   <div class="col-md-3">
                                     <input type="text" class="form-control" id="tb_email_port" placeholder="Enter Port" style="text-align: right;" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                 </div>
                          </div>


                             <div class="form-group">
                                 <label for="tb_email_addr" class="col-md-2 control-label">Email Address</label>
                                <div class="col-md-4">
                                    <input type="email" class="form-control" id="tb_email_addr" placeholder="Enter Email Address" >
                                </div>

                               <label for="tb_email_ccAddr" class="col-md-2 control-label">Email CC Address</label>
                                   <div class="col-md-3">
                                     <input type="email" class="form-control" id="tb_email_ccAddr" placeholder="Enter CC Address" >
                                 </div>
                          </div>

                            <div class="form-group">
                                 <label for="tb_email_pass" class="col-md-2 control-label">Email Password</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_email_pass" placeholder="Enter Email Password">
                                </div>
                          </div>

                            <div class="form-group">
                                 <label for="tb_fb" class="col-md-2 control-label">Facebook</label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control" id="tb_fb" placeholder="Enter Default Facebook" />
                                </div>
                            </div>

                            <div class="form-group">
                                 <label for="tb_website" class="col-md-2 control-label">Website</label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control" id="tb_website" placeholder="Enter Default Website" />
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

        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--  <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>--%>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageSysCompany.js")%>'></script>
</asp:Content>
