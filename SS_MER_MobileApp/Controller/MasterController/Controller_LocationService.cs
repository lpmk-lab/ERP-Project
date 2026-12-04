using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Device.Location;

namespace SS_MER_MobileApp.Controller
{
    public class Controller_LocationService
    {
        public static Double GetDistanaceBetweenTwoPoint(string pointA_Lat, string pointA_Long, string pointB_Lat, string pointB_long)
        {
            //return meter
            double Pont_A_Lat = double.Parse(pointA_Lat);
            double Pont_A_Long = double.Parse(pointA_Long);
            GeoCoordinate Point_A_Coordinate = new GeoCoordinate(Pont_A_Lat, Pont_A_Long);

            double Pont_B_Lat = double.Parse(pointB_Lat);
            double Pont_B_Long = double.Parse(pointB_long);
            GeoCoordinate Point_B_Coordinate = new GeoCoordinate(Pont_B_Lat, Pont_B_Long);

            double distance = Point_A_Coordinate.GetDistanceTo(Point_B_Coordinate);

            return distance;
        }
    }
}