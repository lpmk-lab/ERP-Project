<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster.Master" AutoEventWireup="true" CodeBehind="PlatformPage.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.masterFiles.PlatformPage" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">




</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">



        <div class="row">
      

            <div class="col-sm-8 col-md-12">


                <%--<div class="blog-header">
                    <img class="img-responsive" src='<%= ResolveUrl("../../../img/profile-photos/Clinic background2.jpg")%>' alt="Image" loading="lazy" style="margin-bottom:20px;margin-top:6px;">
                    <small></small>
                </div>--%>
            </div>

        </div> 


        <div class="row">
                 <%--<div class="col-sm-4 col-md-3">
                <div class="panel pos-rel">
                    <div class="pad-all text-center">
                        <div class="widget-control">
                
                        </div>
                        <a href="market">
                            <img alt="Profile Picture" class="img-lg mar-ver" src='<%= ResolveUrl("../../../img/platform/armo.png")%>'>
                            <p class="text-lg text-semibold mar-no text-main">Content Management Module</p>

                        </a>
                     <div class="pad-top btn-groups">
                       
                       </div>
                    </div>

                </div>
                <!---------------------------------->
            </div>

            <div class="col-sm-4 col-md-3">
                <div class="panel pos-rel">
                    <div class="pad-all text-center">
                        <div class="widget-control">
                
                        </div>
                        <a href="mst_items">
                            <img alt="Profile Picture" class="img-lg mar-ver" src='<%= ResolveUrl("../../../img/platform/order.png")%>'>
                            <p class="text-lg text-semibold mar-no text-main">Ordering</p>

                        </a>
                     <div class="pad-top btn-groups">
                       
                       </div>
                    </div>

                </div>
                <!---------------------------------->
            </div>
  --%>
              <div class="col-sm-3 col-md-3">
                <div class="panel pos-rel">
                    <div class="pad-all text-center">
                        <div class="widget-control">
                
                        </div>
                        <a href="mr_list">
                            <img alt="Profile Picture" class="img-lg mar-ver"       src='<%= ResolveUrl("../../../img/profile-photos/logo.jpg")%>'  loading="lazy">
                     <%--       <img alt="Profile Picture" class="img-lg mar-ver" src="/PortalAdministration/img/platform/mini_erp_small.png" loading="lazy">--%>
                      
                            <p class="text-lg text-semibold mar-no text-main">Mini ERP</p>

                        </a>
                     <div class="pad-top btn-groups">
                       
                       </div>
                    </div>

                </div>
                <!---------------------------------->
            </div>   
            <div class="col-sm-4 col-md-3"  id="system_setting" style="display:none">

                <!-- Contact Widget -->
                <!---------------------------------->
                <div class="panel pos-rel">

                    <div class="pad-all text-center">
                        <div class="widget-control">
                           
                        </div>
                        <a href="sysusers">
                            <img alt="Profile Picture" class="img-lg mar-ver" src='<%= ResolveUrl("../../../img/platform/settings.png")%>'>
                            <p class="text-lg text-semibold mar-no text-main">System Setting</p>

                        </a>
                       <div class="pad-top btn-groups">
                         
                       </div>
                    </div>

                </div>
                <!---------------------------------->

            </div>
               <div class="col-sm-3 col-md-3" style="display:none">
                <div class="panel pos-rel">
                    <div class="pad-all text-center">
                        <div class="widget-control">
                
                        </div>
                        <a href="support">
                            <img alt="Profile Picture" class="img-lg mar-ver" src='<%= ResolveUrl("../../../img/platform/id-card.png")%>'>
                            <p class="text-lg text-semibold mar-no text-main">Supports</p>

                        </a>
                     <div class="pad-top btn-groups">
                       
                       </div>
                    </div>

                </div>
                <!---------------------------------->
            </div>
  
        </div>

    </div>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_SliderMenu" runat="server">
                         <!--Menu list item-->
                                     <%--   <li>
                                        <a href="market">
                                            <i class="ion-grid"></i>
                                            <span class="menu-title" data-translate="">CMS
                                            </span>
                                        </a>
                                    </li>                    --%>          
    </asp:Content>

<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_SliderOrderMenu" runat="server">
                         <!--Menu list item-->
                                  <%--      <li>
                                        <a href="pageItem.aspx">
                                            <i class="ion-grid"></i>
                                            <span class="menu-order-title" data-translate="">Ordering Module
                                            </span>
                                        </a>
                                    </li>                              --%>
    </asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceHolder_SlideEMRMenu" runat="server">
                         <!--Menu list item-->
                                        <li>
                                        <a href="stockIns">
                                            <i class="ion-grid"></i>
                                            <span class="menu-emr" data-translate="">Mini ERP

                                            </span>
                                        </a>
                                    </li>                              
    </asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
       <script src='<%= ResolveUrl("PlatformPage.js")%>'></script>               

</asp:Content>
