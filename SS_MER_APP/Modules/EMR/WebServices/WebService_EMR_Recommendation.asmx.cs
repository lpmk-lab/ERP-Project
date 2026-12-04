using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_Recommendation
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Recommendation : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_RecommendationView> GetAllRecommendation(string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.GetAllRecommendation(RequestID);
        }

        [WebMethod]
        public EMR_RecommendationView GetRecommendationDetail(string recom_id, string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.GetRecommendationDetail(recom_id,RequestID);
        }

        [WebMethod]
        public string DeleteRecommendation(string recom_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.DeleteRecommendation(recom_id, user_id,RequestID);
        }

        [WebMethod]
        public string SaveRecommendation(
          string recom_id,
          string user_id,
          string record_id,
          string parent_type,
          string item_id,
          string secondary_type,
          string unit_id,
          string level,
          string info,
          string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.SaveRecommendation(recom_id, user_id,record_id,parent_type,item_id,secondary_type,unit_id,level,info,RequestID);
        }

        [WebMethod]
        public string GetAllRecommendationDataJSONbyOrder(string allergy_id, string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.GetAllRecommendationDataJSONbyOrder(allergy_id,RequestID);
        }

        [WebMethod]
        public  string CheckAllergy(string allergy_type_id, string item_id)
        {
            return Controllers.Controller_EMR_Recommendation.CheckAllergy(allergy_type_id, item_id);
        }
        
        [WebMethod]
        public string GetAllRecommendationJSON(string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.GetAllRecommendationJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMR_Recommendation.do_single_search(search_text,RequestID);
        }
    }
}
