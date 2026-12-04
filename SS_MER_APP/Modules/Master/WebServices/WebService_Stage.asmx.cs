using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_Stage
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Stage : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_StageView> GetAllStage(string RequestID)
        {
            return Master.Controllers.Controller_Stage.GetAllStage(RequestID);
        }
        [WebMethod]
        public Mst_StageView GetStage(string stage_id, string RequestID)
        {

            return Master.Controllers.Controller_Stage.GetStage(stage_id, RequestID);
        }
        [WebMethod]
        public string DeleteStage(string stage_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_Stage.DeleteStage(stage_id, user_id, RequestID);

        }
        [WebMethod]
        public string SaveStage(string stage_id, string user_id, string stage_code, string stage_name, string seq, string country_id, string RequestID)
        {
            return Master.Controllers.Controller_Stage.SaveStage(stage_id, user_id, stage_code, stage_name, seq, country_id, RequestID);
        }
        [WebMethod]
        public string GetAllStageJSON(string RequestID)
        {
            return Master.Controllers.Controller_Stage.GetAllStageJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_Stage.do_single_search(search_text, RequestID);
        }
    }
}
