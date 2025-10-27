using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Maxton_MVC.Controllers
{
    public class PagesController : Controller
    {
        // GET: Pages
    
        public ActionResult E404()
        {
            return View();
        }
        public ActionResult E505()
        {
            return View();
        }
        public ActionResult Comingsoon()
        {
            return View();
        }
        public ActionResult Blank()
        {
            return View();
        }
    }
}