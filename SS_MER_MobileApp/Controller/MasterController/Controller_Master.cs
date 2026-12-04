using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SS_MER_MobileApp.Controller.MasterController
{
    public class Controller_Master
    {
        private static string ourSKey = "1B2M2Y8AsgTpgAmY7PhCfg==";
        private static string ourDKey = "1B2M2Y8AsgTpgAmY7PhCfg==";

        #region Get
        public static string CheckingSignKey(string sign)
        {
            string str = "";
            string responseInfo = "";
            string return_data = "";
            if (sign == ourDKey)
            {
                return "Success~";

            }
            else
            {
                responseInfo = Controller_Common.getMessage("401", "Unauthorized Error");
                return_data = Controller_Common.getResponse(str, responseInfo);
            }

            return "Fail~" + return_data;
        }     

        public static string GetEncryptString(string info, string key)
        {
            string encrypt_text = Controller_TextEncryption.Encrypt(info, key);
            return encrypt_text;
        }

        public static string GetDecryptString(string info, string key)
        {
            string decrypt_text = Controller_TextEncryption.Decrypt(info, key);
            return decrypt_text;
        }

        #endregion
    }
}