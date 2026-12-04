<%@ Page Title="" Language="C#"
    AutoEventWireup="true" CodeBehind="pageAttachmentv2.aspx.cs"
    Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.systemImage.pageAttachmentv2" %>

<%@ Register Assembly="DevExpress.Web.v22.2, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web" TagPrefix="dx" %>
<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemImage/UploadedFilesContainer.ascx" TagPrefix="uc1" TagName="UploadedFilesContainer" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">

    <title>File Upload</title>
    <link href='https://fonts.googleapis.com/css?family=Open+Sans:400,300,600,700' rel='stylesheet' type='text/css'>

    <!--Bootstrap Stylesheet [ REQUIRED ]-->
    <link href='<%= ResolveUrl("../../../css/bootstrap.min.css")%>' rel="stylesheet">

    <!--Nifty Stylesheet [ REQUIRED ]-->
    <link href='<%= ResolveUrl("../../../css/nifty.min.css")%>' rel="stylesheet">

    <!--Nifty Stylesheet [ REQUIRED ]-->
    <link href='<%= ResolveUrl("../../../css/nifty.css")%>' rel="stylesheet">

    <!--Nifty Premium Icon [ DEMONSTRATION ]-->
    <link href='<%= ResolveUrl("../../../css/demo/nifty-demo-icons.min.css")%>' rel="stylesheet">
    <link href='<%= ResolveUrl("../../../plugins/toastr/toastr.css")%>' rel="stylesheet" />

    <!--Pace - Page Load Progress Par [OPTIONAL]-->
    <link href='<%= ResolveUrl("../../../plugins/pace/pace.min.css")%>' rel="stylesheet">

    <!--Demo [ DEMONSTRATION ]-->
    <link href='<%= ResolveUrl("../../../css/animate.css")%>' rel="stylesheet" />
    <link href='<%= ResolveUrl("../../../css/demo/nifty-demo.min.css")%>' rel="stylesheet">
    <link rel="shortcut icon" type="text/x-html-insertion" href='<%=ResolveUrl("../../../img/bg-img/favicon.png") %>'>
    <link href='<%= ResolveUrl("attachment.css")%>' rel="stylesheet" />
    <link rel="stylesheet" type="text/css" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.spa.css")%>' />
    <link rel="stylesheet" type="text/css" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' />
    <link rel="dx-theme" data-theme="generic.light" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' />
    <link rel="dx-theme" data-theme="android5.light" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.android5.light.css")%>' />
    <link rel="dx-theme" data-theme="ios7.default" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.ios7.default.css")%>' />
    <link rel="dx-theme" data-theme="win10.black" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.win10.black.css")%>' />
    <link rel="dx-theme" data-theme="win10.white" href='<%= ResolveUrl("../../../plugins/WidgetsGallery/css/dx.win10.white.css")%>' />
    
    <script type="text/javascript">
        function onFileUploadComplete(s, e) {
            if (e.callbackData) {
                var fileData = e.callbackData.split('|');
                var fileName = fileData[0],
                    fileUrl = fileData[1],
                    fileSize = fileData[2];
                DXUploadedFilesContainer.AddFile(fileName, fileUrl, fileSize);
            }
        }
    </script>
    <%--end highlighted block--%>

    <style>
        .demo-my-bg {
            background-image: url(../../../PortalAdministration/img/bg-img/bg-img-3.jpg);
        }
    </style>
</head>
<body>
    <div id="container" class="cls-container">

        <!-- BACKGROUND IMAGE -->
        <!--===================================================-->
        <div id="bg-overlay" class="bg-img"   ></div>

        <!-- LOGIN FORM -->
        <!--===================================================-->

        <div class="cls-content">
            <div class="cls-content-bg     animated  fadeIn delay-1s"> 
                <form id="form1"  >
                    <div class="row" style="border: 1px solid #ddd; min-height: 150px; text-align: left; vertical-align:central ;background-color:white;border-radius:10px; margin:10px;">
                        <div class="col-md-3 col-sm-3 col-xs-3">
                            <img src='<%= ResolveUrl("../../../img/iconImages/icon_upload.png")%>' alt="Upload" style="height: 80px;margin:20px 20px 20px 10px;">
                        </div>
                        <div class="col-md-9 col-sm-9 col-xs-9" style="margin-top:20px;">
                            <span style="text-align: right;margin-top:20px;">Picture Upload</span><br />
                            <mark style="font-size: 11px;">Maximum file size: <span>800 kb</span>. </mark>
                            <br />
                            <div class="demo-container" >
                                <div id="fileuploader" style="margin-left:-10px; width:100%">
                                    <br />
                                    <div >
                                        <div style="width:340px;height:70px;background-color:Red;padding-left:20px;color:white">
                                            <br />
                                            <h4 style="color:white !important">Only images with following extensions are valid - png, jpeg, jpg.</h4>
                                        </div>
                                    </div>
                                    <div class="widget-container" style=" width:100%">
                                        <div id="file-uploader"></div>                                                       
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!--===================================================-->
    <!--===================================================-->
    <!--===================================================-->
    <!-- END OF CONTAINER -->
    <!--JAVASCRIPT-->
    <!--=================================================-->
    <script src='<%= ResolveUrl("../../../js/jquery.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/bootstrap.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/nifty.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/bootbox/bootbox.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/demo/bg-images.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/cookie/jquery.cookie.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/toastr/toastr.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/systematic/jquery.systematic.common.js")%>'></script>

    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("Demo.js")%>'></script>
    <script src='<%= ResolveUrl("pageAttachmentv2.js")%>'></script>
</body>
</html>



