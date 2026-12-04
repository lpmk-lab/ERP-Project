
using System.Linq;
using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Commons.Method.StaffBranchRelationship
{

    public static class StaffBranchRelationship
    {

        public static string getAddressOfBranchByStaff(string userID)
        {

            string address = "-";
            string addressType = "-";
            if (userID != "")
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_StaffView mst_Staff = (from c in dc.Mst_StaffViews where c.UserID == userID && c.Active == true select c).FirstOrDefault();
                if (mst_Staff != null)
                {
                    address = mst_Staff.BranchAddress;
                    addressType = mst_Staff.BranchType;
                }
                else
                {
                    address = HCMst.DefaultAddress;
                    addressType = HCMst.DefaultAddressType;

                }
            }
           
        



            return addressType + "~" + address;

        }



    }
}