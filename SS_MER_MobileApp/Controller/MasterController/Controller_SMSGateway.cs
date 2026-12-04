using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Web;
using SS_MER_MobileApp.LINQ;
namespace SS_MER_MobileApp.Controller
{
    public static class Controller_SMSGateway
    {
        public static string default_sms_gateway = "smspoh";
        public static string smspoh_token = "y8Lf56OdQcvv29SuXPw1UxvAm-gj-6wJC273z1tWm3nND9906fquy19lfAeh6Pl9";
        public static string sent_test_sms()
        {
            return sent_sms("09422555841", "This is test message on " + DateTime.Now.ToString("dd/MM/yyyy hh:mm tt"));
        }
        public static string sent_sms(string contact_phone_no, string message)
        {
            string result = "";
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            SysSMSLog the_new_log = new SysSMSLog()
            {
                SMSLogID = Guid.NewGuid().ToString(),
                Active = true,
                CreatedBy = "1",
                ModifiedBy = "1",
                CreatedOn = DateTime.Now,
                ModifiedOn = DateTime.Now,
                LastAction = Guid.NewGuid().ToString(),
                SentOn = DateTime.Now,
                Message = "",
                Result = "",
                SMSPhoneNumber = ""
            };
            dc.SysSMSLogs.InsertOnSubmit(the_new_log);
            try
            {


                if (default_sms_gateway == "smspoh")
                {
                    var httpWebRequest = (HttpWebRequest)WebRequest.Create("https://smspoh.com/api/v2/send");
                    httpWebRequest.ContentType = "application/json";
                    httpWebRequest.Method = "POST";
                    httpWebRequest.PreAuthenticate = true;
                    httpWebRequest.Headers.Add("Authorization", "Bearer " + smspoh_token);

                    using (var streamWriter = new StreamWriter(httpWebRequest.GetRequestStream()))
                    {
                        the_new_log.SMSPhoneNumber = contact_phone_no;
                        string json = "{" +
                                        "\"to\":\"" + contact_phone_no + "\"," +
                                        "\"message\":\"" + message + "\"," +
                                        "\"sender\":\"SYSTEMATIC\"" +
                                     "}";

                        streamWriter.Write(json);
                    }

                    var httpResponse = (HttpWebResponse)httpWebRequest.GetResponse();
                    using (var streamReader = new StreamReader(httpResponse.GetResponseStream()))
                    {
                        result = streamReader.ReadToEnd();
                        the_new_log.Result = result;
                    }
                }
                result = "Success~" + result;
            }
            catch (Exception ex)
            {
                result = "Error~" + ex.Message;
            }
            finally
            {
                the_new_log.Result = result;
                dc.SubmitChanges();
            }
            return result;
        }


    }
}