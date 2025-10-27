using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Maxton_MVC.Controllers
{
    public class WidgetsController : Controller
    {
        // GET: Widgets
        public ActionResult Data()
        {
            return View();
        }
        public ActionResult Static()
        {
            return View();
        }
    }
}