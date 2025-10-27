using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Maxton_MVC.Controllers
{
    public class AppsController : Controller
    {
        // GET: Apps
        public ActionResult Chatbox()
        {
            return View();
        }
        public ActionResult Emailbox()
        {
            return View();
        }
        public ActionResult Emailread()
        {
            return View();
        }
        public ActionResult Filemanager()
        {
            return View();
        }
        public ActionResult Calender()
        {
            return View();
        }
        public ActionResult Todo()
        {
            return View();
        }
        public ActionResult Invoice()
        {
            return View();
        }
    }
}