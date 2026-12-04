<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pagePatientVisit.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.patientVisitCount.pagePatientVisit" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />

    <style>
        #chart {
            height: 500px;
        }

        span#TitleGrid {
            font-size: 24px;
            font-weight: 800;
            margin-top: 13px;
            margin-bottom: -6px;
            margin-left: 0%;
            color: #4d627b;
            width: 27%;
        }

        .list_total_count {
            margin-top: 13px;
            font-weight: 800;
            font-size: 24px;
            color: #4d627b;
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">

        <div class="col-md-12">

            <div class="panel">


                <div class="panel-body">
                    <div class="row">
                        <div class="col-md-1" style="text-align: right">
                            <h4>
                                <label for="monthy">Month</label></h4>
                        </div>
                        <div class="col-md-4">
                            <div class="dx-field-value" style="float: left;">
                                <div id="escape"></div>
                            </div>
                        </div>

                        <div class="col-md-2" style="text-align: right">
                            <h4>
                                <label for="hf_visit_id">Visit Status</label></h4>
                        </div>
                        <div class="col-md-3" id="the_form_visit">
                            <div id="lookup_visit"></div>
                            <input type="text" id="hf_visit_id" data-parsley-required-message='Please Choose Visit Status'>
                        </div>
                    </div>

                    <br />
                    <div class="row">
                        <div class="col-md-12">
                            <div class="row">
                                <div class="col-md-12">
                                    <div class="dx-viewport">
                                        <div class="demo-container">
                                            <div id="chart">
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-md-2" style="display: none;">
                                    <div class="demo-container">
                                        <div id="pie"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row" >
                                <div class="col-md-12">
                                    <div class="row" id="grid_row">
                                        <span id="TitleGrid"></span>
                                        <span class="list_total_count"></span>
                                    </div>

                                    <div class="dx-viewport demo-container" id="panel_list_background" >
                                        <div id="gridContainer"></div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("pagePatientVisit.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>
