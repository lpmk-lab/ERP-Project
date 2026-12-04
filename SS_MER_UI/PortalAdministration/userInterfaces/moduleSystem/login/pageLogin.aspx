<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="pageLogin.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.login.pageLogin" %>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="description" content="STD" />
<title>Login | STD</title>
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
<link href='<%= ResolveUrl("../../../css/animate.css")%>'  rel="stylesheet" />
<link href='<%= ResolveUrl("../../../css/demo/nifty-demo.min.css")%>' rel="stylesheet">
    <link rel="shortcut icon" type="text/x-html-insertion" href='<%=ResolveUrl("../../../img/favicon.ico") %>'>
     
<style>
    /* Fullscreen background */
    .cls-container {
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: url('<%= ResolveUrl("../../../img/bg-img/bg.jpg")%>') no-repeat center center;
        font-family: 'Open Sans', sans-serif;
    }

    /* Rectangular login box with two columns */
    .cls-content {
        width: 700px;
        max-width: 95%;
        background-color: #ffffff;
        border-radius: 10px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.3);
        display: flex;
        overflow: hidden;
        animation: fadeIn 1s ease-in-out;
    }

    /* Left photo column */
    .login-photo {
        flex: 1;
       
        background-size: cover;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    }

    .login-photo img {
        max-width: 100%;
        max-height: 80%;
        border-radius: 8px;
    }

    /* Right form column */
    .login-form {
        flex: 1;
        padding: 40px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
    }

    .login-form h1 {
        font-size: 24px;
        margin-bottom: 25px;
        font-weight: 600;
        color: #333;
    }

    .form-control {
        border-radius: 6px;
        height: 45px;
        font-size: 14px;
        margin-bottom: 15px;
    }

    .btn-info {
        background-color: #0a78ba;
        border-color: #0a78ba;
        border-radius: 6px;
        font-size: 16px;
        font-weight: 600;
        height: 45px;
        transition: 0.3s;
        width: 100%;
    }

    .btn-info:hover {
        background-color: #095a8b;
    }
    .cls-content {
    
    padding-top: 0vh !important; 

}
    .version {
        margin-top: 12px;
        font-size: 12px;
        color: #555;
    }

    @keyframes fadeIn {
        from {opacity: 0; transform: translateY(-20px);}
        to {opacity: 1; transform: translateY(0);}
    }

    /* Responsive for mobile */
    @media (max-width: 768px) {
        .cls-content {
            flex-direction: column;
            width: 90%;
        }
        .login-photo, .login-form {
            flex: none;
            width: 100%;
        }
        .login-photo {
            height: 200px;
        }
    }
</style>

</head>
<body>
<div id="container" class="cls-container">
    <div class="cls-content">
        <!-- Left photo column -->
        <div class="login-photo">
            <img src='<%= ResolveUrl("../../../img/profile-photos/Logo.jpg")%>' alt="Logo">
        </div>

        <!-- Right form column -->
        <div class="login-form">
            <h1></h1>
            <form>
                <input type="text" class="form-control" placeholder="User Code" autofocus id="usercode">
                <input type="password" class="form-control" placeholder="Password" id="password">
                <button class="btn btn-info" onclick="do_login('','');return false;">Login</button>
            </form>
            <%--<div class="version">Version 4.0.2</div>--%>
        </div>
    </div>
</div>

     <div class="modal fade" id="org-modal" role="dialog" tabindex="-1" aria-labelledby="demo-default-modal" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <!--Modal header-->
                <div class="modal-header">
                    <button type="button" class="close" data-dismiss="modal"><i class="pci-cross pci-circle"></i></button>
                    <h4 class="modal-title">Add Organization</h4>
                </div>
                <!--Modal body-->
                  <form id="form_org">
                <div class="modal-body">                  
                    <div class="row">
                        <div class="col-sm-6">
                            <div class="form-group">
                                <input type="text" id="tb_orgname_save" class="form-control" placeholder="Organization Name" autofocus required>
                            </div>
                        </div>
                        <div class="col-sm-6">
                            <div class="form-group">
                                <input type="text" id="tb_orgcode_save" class="form-control" placeholder="Organization Code" required>
                            </div>
                        </div>
                    </div>                                      
                </div>
                <!--Modal footer-->
                <div class="modal-footer">
                    <button data-dismiss="modal" class="btn btn-default" type="button">Close</button>
                    <input class="btn btn-primary" type="button" value="Save" onclick="save_org();">
                </div>
              </form>
            </div>
        </div>
    </div>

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
    <script src='<%= ResolveUrl("pageLogin.js")%>'></script>  
</body>
</html>
