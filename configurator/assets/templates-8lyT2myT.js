var e=`{
  "version": 1,
  "title": "A million bubbles, size in screen points",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "bubbles3d",
      "name": "Bubbles 3D",
      "parameters": {
        "sizeUnit": "Screen"
      },
      "data": {
        "kind": "sample",
        "sample": "spiralBubbles",
        "count": 1000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1.2..1.2",
    "xTitle": "x",
    "yRange": "-1.2..1.2",
    "yTitle": "y",
    "zRange": "-1.2..1.2",
    "zTitle": "z"
  }
}
`,t=`{
  "version": 1,
  "title": "1 million minute candles",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "hollow": true,
        "volumeShare": 0.25
      },
      "data": {
        "kind": "sample",
        "sample": "minuteWalk",
        "count": 1000000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,n=`{
  "version": 1,
  "title": "Columns over a raster",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "columns3d",
      "name": "Columns 3D",
      "parameters": {
        "gloss": 0.4,
        "size": 16,
        "zFrom": 0,
        "zTo": 1.2
      },
      "data": {
        "kind": "sample",
        "sample": "rasterHills",
        "count": 1000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "zRange": "0..1.2",
    "zTitle": "Value"
  }
}
`,r=`{
  "version": 1,
  "title": "10 000 hexagons",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 150,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 44,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "polygons",
      "name": "",
      "parameters": {
        "thickness": 0.5
      },
      "data": {
        "kind": "sample",
        "sample": "honeycomb",
        "count": 10000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,i=`{
  "version": 1,
  "title": "AnnotationStyles",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "annotationedit",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [
    {
      "type": "hline",
      "parameters": {
        "color": "#F05A5AFF",
        "dash": "Dashed",
        "label": "Upper limit",
        "labelColor": "#FFFFFFFF",
        "labelIcon": "Warning",
        "labelPlace": "End",
        "y": 1.1
      }
    },
    {
      "type": "vline",
      "parameters": {
        "color": "#6ED282FF",
        "label": "Trigger",
        "labelFill": "#00000000",
        "labelSize": 14,
        "labelTurn": "AlongLine",
        "thickness": 2,
        "x": 6
      }
    },
    {
      "type": "band",
      "parameters": {
        "color": "#6ED2822D",
        "dash": "Dotted",
        "from": 7.5,
        "label": "Window",
        "labelBorder": "#6ED282FF",
        "labelColor": "#6ED282FF",
        "labelFill": "#00000000",
        "thickness": 1.5,
        "to": 9
      }
    },
    {
      "type": "box",
      "parameters": {
        "color": "#F0825AFF",
        "dash": "Dashed",
        "label": "Peak",
        "labelBorder": "#1E1E1EFF",
        "labelBorderWidth": 1.5,
        "labelIcon": "Info",
        "x1": 1.9,
        "x2": 3.6,
        "y1": 1.25,
        "y2": 0.55
      }
    },
    {
      "type": "line",
      "parameters": {
        "color": "#966EE6FF",
        "dash": "Dotted",
        "label": "Trend",
        "labelIcon": "Arrow",
        "labelPlace": "Middle",
        "labelTurn": "AlongLine",
        "x1": 0.4,
        "x2": 4.6,
        "y1": -1.3,
        "y2": -0.5
      }
    },
    {
      "type": "text",
      "parameters": {
        "color": "#F05A5AFF",
        "labelAngle": 15,
        "labelBorder": "#F05A5AFF",
        "labelColor": "#F05A5AFF",
        "labelFill": "#F05A5A3C",
        "labelTurn": "Angle",
        "text": "Turned note",
        "x": 6.6,
        "y": -1.05
      }
    }
  ],
  "scene": {}
}
`,a=`{
  "version": 1,
  "title": "Symbols at annotations",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Level",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Wave",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "annotationedit",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [
    {
      "type": "hline",
      "parameters": {
        "color": "#F05A5AFF",
        "label": "Too hot",
        "labelColor": "#FFFFFFFF",
        "labelPlace": "End",
        "labelSymbol": "thermostat",
        "y": 1.1
      }
    },
    {
      "type": "vline",
      "parameters": {
        "color": "#F0BE5AFF",
        "label": "Power on",
        "labelIconColor": "#1E1E1EFF",
        "labelSymbol": "bolt",
        "labelSymbolSize": 20,
        "x": 6
      }
    },
    {
      "type": "hline",
      "parameters": {
        "color": "#6ED282FF",
        "label": "Service due",
        "labelColor": "#6ED282FF",
        "labelFill": "#00000000",
        "labelPlace": "Start",
        "labelSymbol": "build",
        "labelSymbolSize": 24,
        "y": -1.2
      }
    }
  ],
  "scene": {}
}
`,o=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "annotationedit",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [
    {
      "type": "hline",
      "parameters": {
        "label": "Limit",
        "y": 1.1
      }
    },
    {
      "type": "vline",
      "parameters": {
        "label": "Start",
        "x": 4
      }
    }
  ],
  "scene": {}
}
`,s=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "polar",
      "name": "",
      "parameters": {
        "radius": 40,
        "spokes": 8
      },
      "data": {
        "kind": "sample",
        "sample": "azimuthCut",
        "count": 361,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,c=`{
  "version": 1,
  "title": "Antenna gain",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "antenna3d",
      "name": "Antenna pattern",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "mainLobe",
        "count": 361,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,l=`{
  "version": 1,
  "title": "AreaStacked",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 9,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "stackedarea",
      "name": "",
      "parameters": {
        "colors": "#4CC9F040, #F7258540, #7CFC9A40"
      },
      "data": {
        "kind": "sample",
        "sample": "gappedLayers",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,u=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 3,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "area",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "raisedSine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,d=`{
  "version": 1,
  "title": "y = x \\u00B7 sin(x) / 2 \\u2212 1",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -10,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": true,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -6,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": true,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "y",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "waveAroundZero",
        "count": 1001,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,f=`{
  "version": 1,
  "title": "y = x \\u00B7 sin(x) / 2 \\u2212 1",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -10,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": true,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -6,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": true,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "y",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "waveAroundZero",
        "count": 1001,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,p=`{
  "version": 1,
  "title": "Axis box",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "box3d",
      "name": "Axis box only",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "scattered",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "0..10",
    "xTitle": "Time in s",
    "yRange": "-5..5",
    "yTitle": "Offset in mm",
    "zRange": "0..100",
    "zTitle": "Level in dB"
  }
}
`,m=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "band",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "band",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,h=`{
  "version": 1,
  "title": "BarsGrouped",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "barRowsGap",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,g=`{
  "version": 1,
  "title": "BarsHorizontal",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 14,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {
        "horizontal": true,
        "layout": "Stacked"
      },
      "data": {
        "kind": "sample",
        "sample": "barRowsGap",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,_=`{
  "version": 1,
  "title": "BarsPercent",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 100,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {
        "layout": "Percent"
      },
      "data": {
        "kind": "sample",
        "sample": "barRowsGap",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,v=`{
  "version": 1,
  "title": "BarsStacked",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 14,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {
        "layout": "Stacked"
      },
      "data": {
        "kind": "sample",
        "sample": "barRowsGap",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,y=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "barRows",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,b=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Normal, Skewed, Two peaks",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "boxplot",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeGroups",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,x=`{
  "version": 1,
  "title": "BoxViolin",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Normal, Schief, Zweigipflig",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "top",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "bottom",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 1,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "boxplot",
      "name": "",
      "yAxis": "top",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeGroups",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "violin",
      "name": "",
      "yAxis": "bottom",
      "parameters": {
        "color": "#F7258540"
      },
      "data": {
        "kind": "sample",
        "sample": "threeGroups",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,S=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bubbles",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "cloudSizes",
        "count": 40,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,C=`{
  "version": 1,
  "title": "Wells, volume by yield in m\\u00B3 per day",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "bubbles3d",
      "name": "Bubbles 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "wells",
        "count": 180,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "0..10",
    "xTitle": "East in km",
    "yRange": "0..10",
    "yTitle": "North in km",
    "zRange": "0..8",
    "zTitle": "Depth in 100 m"
  }
}
`,w=`{
  "version": 1,
  "title": "Working days only, the weekends take no room",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": true,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "workdayWalk",
        "count": 60,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,T=`{
  "version": 1,
  "title": "Working days only, the weekends take no room",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": true,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "workdayWalk",
        "count": 60,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,E=`{
  "version": 1,
  "title": "Share price, the last day trades live",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "live",
        "sample": "dailyWalk",
        "count": 250,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,D=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "months",
        "count": 12,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,O=`{
  "version": 1,
  "title": "CategoryAxis",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Januar, Februar, M\\u00E4rz, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": -45,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "months",
        "count": 12,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,k=`{
  "version": 1,
  "title": "CategoryThinning",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Sensor 0, Sensor 1, Sensor 2, Sensor 3, Sensor 4, Sensor 5, Sensor 6, Sensor 7, Sensor 8, Sensor 9, Sensor 10, Sensor 11, Sensor 12, Sensor 13, Sensor 14, Sensor 15, Sensor 16, Sensor 17, Sensor 18, Sensor 19, Sensor 20, Sensor 21, Sensor 22, Sensor 23, Sensor 24, Sensor 25, Sensor 26, Sensor 27, Sensor 28, Sensor 29, Sensor 30, Sensor 31, Sensor 32, Sensor 33, Sensor 34, Sensor 35, Sensor 36, Sensor 37, Sensor 38, Sensor 39, Sensor 40, Sensor 41, Sensor 42, Sensor 43, Sensor 44, Sensor 45, Sensor 46, Sensor 47, Sensor 48, Sensor 49, Sensor 50, Sensor 51, Sensor 52, Sensor 53, Sensor 54, Sensor 55, Sensor 56, Sensor 57, Sensor 58, Sensor 59, Sensor 60, Sensor 61, Sensor 62, Sensor 63, Sensor 64, Sensor 65, Sensor 66, Sensor 67, Sensor 68, Sensor 69, Sensor 70, Sensor 71, Sensor 72, Sensor 73, Sensor 74, Sensor 75, Sensor 76, Sensor 77, Sensor 78, Sensor 79, Sensor 80, Sensor 81, Sensor 82, Sensor 83, Sensor 84, Sensor 85, Sensor 86, Sensor 87, Sensor 88, Sensor 89, Sensor 90, Sensor 91, Sensor 92, Sensor 93, Sensor 94, Sensor 95, Sensor 96, Sensor 97, Sensor 98, Sensor 99, Sensor 100, Sensor 101, Sensor 102, Sensor 103, Sensor 104, Sensor 105, Sensor 106, Sensor 107, Sensor 108, Sensor 109, Sensor 110, Sensor 111, Sensor 112, Sensor 113, Sensor 114, Sensor 115, Sensor 116, Sensor 117, Sensor 118, Sensor 119, Sensor 120, Sensor 121, Sensor 122, Sensor 123, Sensor 124, Sensor 125, Sensor 126, Sensor 127, Sensor 128, Sensor 129, Sensor 130, Sensor 131, Sensor 132, Sensor 133, Sensor 134, Sensor 135, Sensor 136, Sensor 137, Sensor 138, Sensor 139, Sensor 140, Sensor 141, Sensor 142, Sensor 143, Sensor 144, Sensor 145, Sensor 146, Sensor 147, Sensor 148, Sensor 149, Sensor 150, Sensor 151, Sensor 152, Sensor 153, Sensor 154, Sensor 155, Sensor 156, Sensor 157, Sensor 158, Sensor 159, Sensor 160, Sensor 161, Sensor 162, Sensor 163, Sensor 164, Sensor 165, Sensor 166, Sensor 167, Sensor 168, Sensor 169, Sensor 170, Sensor 171, Sensor 172, Sensor 173, Sensor 174, Sensor 175, Sensor 176, Sensor 177, Sensor 178, Sensor 179, Sensor 180, Sensor 181, Sensor 182, Sensor 183, Sensor 184, Sensor 185, Sensor 186, Sensor 187, Sensor 188, Sensor 189, Sensor 190, Sensor 191, Sensor 192, Sensor 193, Sensor 194, Sensor 195, Sensor 196, Sensor 197, Sensor 198, Sensor 199",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 2,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "sensors",
        "count": 200,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,A=`{
  "version": 1,
  "title": "200 million points from a file",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "cloudFile3d",
      "name": "Point cloud from a file",
      "parameters": {
        "colormap": "Viridis",
        "pointSize": 2
      },
      "data": {
        "kind": "sample",
        "sample": "landscapeFile",
        "count": 200000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,j=`{
  "version": 1,
  "title": "A million points per second",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "scatter3d",
      "name": "Scatter 3D",
      "parameters": {
        "size": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "sweepLive",
        "count": 5000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,M=`{
  "version": 1,
  "title": "Scanned landscape",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "cloud3d",
      "name": "Point cloud",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "landscape",
        "count": 100000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,N=`{
  "version": 1,
  "title": "Scanned landscape",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "cloud3d",
      "name": "Point cloud",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "landscape",
        "count": 20000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,P=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "oscilloscope",
      "name": "",
      "parameters": {
        "channels": 1,
        "live": true,
        "noise": 0.3,
        "persistence": "ColorGrade",
        "positions": "0",
        "signals": "Sine",
        "trigger": 0,
        "volts": "1"
      },
      "data": {
        "kind": "sample",
        "sample": "scope",
        "count": 3000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,F=`{
  "version": 1,
  "title": "Columns over a raster",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "columns3d",
      "name": "Columns 3D",
      "parameters": {
        "gloss": 0.4,
        "size": 16,
        "zFrom": 0,
        "zTo": 1.2
      },
      "data": {
        "kind": "sample",
        "sample": "rasterHills",
        "count": 16,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "zRange": "0..1.2",
    "zTitle": "Value"
  }
}
`,I=`{
  "version": 1,
  "title": "Height lines with their values",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "contour",
      "name": "Height",
      "parameters": {
        "filled": true,
        "from": -1,
        "labels": true,
        "levels": 10,
        "size": 6,
        "to": 1.25
      },
      "data": {
        "kind": "sample",
        "sample": "hills",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,L=`{
  "version": 1,
  "title": "Contour",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "contour",
      "name": "",
      "parameters": {
        "filled": true,
        "from": -1,
        "labels": false,
        "levels": 10,
        "size": 6,
        "to": 1.25
      },
      "data": {
        "kind": "sample",
        "sample": "hillsWithGap",
        "count": 128,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,R=`{
  "version": 1,
  "title": "CrosshairSnap",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 40,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "crosshair",
      "parameters": {
        "snap": true
      }
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,z=`{
  "version": 1,
  "title": "Borehole log",
  "theme": "TachyonDark",
  "xDown": true,
  "xAxes": [
    {
      "id": "depth",
      "kind": "numeric",
      "title": "Depth in m",
      "minimum": 0,
      "maximum": 1500,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "value",
      "kind": "numeric",
      "title": "Gamma in API, temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "area",
      "name": "Gamma",
      "parameters": {
        "color": "#FFBE0B5A"
      },
      "data": {
        "kind": "sample",
        "sample": "gammaLog",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "boreholeTemperature",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "Core samples",
      "parameters": {
        "color": "#4CC9F0",
        "size": 9
      },
      "data": {
        "kind": "sample",
        "sample": "coreSamples",
        "count": 16,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,B=`{
  "version": 1,
  "title": "Test bench",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "t",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 60,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "temperature",
      "kind": "numeric",
      "title": "Temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "pressure",
      "kind": "numeric",
      "title": "Pressure in bar",
      "minimum": 0,
      "maximum": 12,
      "isInverted": false,
      "isOpposite": true,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Inlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FFBE0B",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench1",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Core",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FB5607",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench2",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Outlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench3",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Pump",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#4CC9F0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench4",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Filter",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#3A86FF",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench5",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Valve",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#06D6A0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench6",
        "count": 601,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {
        "values": true
      }
    }
  ],
  "legend": {
    "title": "Temperatures",
    "placement": "TopLeft",
    "series": "Inlet, Core, Outlet"
  },
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "secondLegend": {
    "title": "Pressures",
    "placement": "Bottom",
    "series": "Pump, Filter, Valve"
  },
  "scene": {}
}
`,V=`{
  "version": 1,
  "title": "Crosshair",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 40,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,H=`{
  "version": 1,
  "title": "Surface with its cut",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "surfaceCut3d",
      "name": "Surface with its cut",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "hillAcross",
        "count": 256,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,U=`{
  "version": 1,
  "title": "Surface",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "hillMesh",
        "count": 96,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "planes": "-1 0 0 @ -0.35; -0.5 1 0 @ -0.5",
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,W=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 1,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 1,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Cut",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "hillCut",
        "count": 256,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,G=`{
  "version": 1,
  "title": "Borehole log",
  "xDown": true,
  "xAxes": [
    {
      "id": "depth",
      "kind": "numeric",
      "title": "Depth in m",
      "minimum": 0,
      "maximum": 1500,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "value",
      "kind": "numeric",
      "title": "Gamma in API, temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "area",
      "name": "Gamma",
      "parameters": {
        "color": "#FFBE0B5A"
      },
      "data": {
        "kind": "sample",
        "sample": "gammaLog",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "boreholeTemperature",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "Core samples",
      "parameters": {
        "color": "#4CC9F0",
        "size": 9
      },
      "data": {
        "kind": "sample",
        "sample": "coreSamples",
        "count": 16,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,K=`{
  "version": 1,
  "title": "Borehole log",
  "xDown": true,
  "xAxes": [
    {
      "id": "depth",
      "kind": "numeric",
      "title": "Depth in m",
      "minimum": 0,
      "maximum": 1500,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "value",
      "kind": "numeric",
      "title": "Gamma in API, temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "area",
      "name": "Gamma",
      "parameters": {
        "color": "#FFBE0B5A"
      },
      "data": {
        "kind": "sample",
        "sample": "gammaLog",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "boreholeTemperature",
        "count": 1501,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "Core samples",
      "parameters": {
        "color": "#4CC9F0",
        "size": 9
      },
      "data": {
        "kind": "sample",
        "sample": "coreSamples",
        "count": 16,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,q=`{
  "version": 1,
  "title": "16 channels of 1 billion points each",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "SYNC, LED, PWR, ERR, IRQ, D7, D6, D5, D4, D3, D2, D1, D0, WR, CS, CLK",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "digital",
      "name": "CLK",
      "parameters": {
        "channel": 0,
        "color": "#F0C850",
        "high": 15.3,
        "low": 14.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "CS",
      "parameters": {
        "channel": 1,
        "color": "#F09646",
        "high": 14.3,
        "low": 13.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "WR",
      "parameters": {
        "channel": 2,
        "color": "#F09646",
        "high": 13.3,
        "low": 12.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D0",
      "parameters": {
        "channel": 3,
        "color": "#5AC878",
        "high": 12.3,
        "low": 11.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D1",
      "parameters": {
        "channel": 4,
        "color": "#5AC878",
        "high": 11.3,
        "low": 10.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D2",
      "parameters": {
        "channel": 5,
        "color": "#5AC878",
        "high": 10.3,
        "low": 9.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D3",
      "parameters": {
        "channel": 6,
        "color": "#5AC878",
        "high": 9.3,
        "low": 8.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D4",
      "parameters": {
        "channel": 7,
        "color": "#5AC878",
        "high": 8.3,
        "low": 7.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D5",
      "parameters": {
        "channel": 8,
        "color": "#5AC878",
        "high": 7.3,
        "low": 6.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D6",
      "parameters": {
        "channel": 9,
        "color": "#5AC878",
        "high": 6.3,
        "low": 5.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "D7",
      "parameters": {
        "channel": 10,
        "color": "#5AC878",
        "high": 5.3,
        "low": 4.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "IRQ",
      "parameters": {
        "channel": 11,
        "color": "#F05A5A",
        "high": 4.3,
        "low": 3.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "ERR",
      "parameters": {
        "channel": 12,
        "color": "#F05A5A",
        "high": 3.3,
        "low": 2.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "PWR",
      "parameters": {
        "channel": 13,
        "color": "#5AA0F0",
        "high": 2.3,
        "low": 1.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "LED",
      "parameters": {
        "channel": 14,
        "color": "#5AA0F0",
        "high": 1.3,
        "low": 0.7,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    },
    {
      "type": "digital",
      "name": "SYNC",
      "parameters": {
        "channel": 15,
        "color": "#5AA0F0",
        "high": 0.3,
        "low": -0.3,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "logicBus",
        "count": 1000000000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,J=`{
  "version": 1,
  "title": "Power mix",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "donut3d",
      "name": "Donut 3D",
      "parameters": {
        "height": 0.25,
        "innerRadius": 0.55
      },
      "data": {
        "kind": "sample",
        "sample": "tenSources",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Y=`{
  "version": 1,
  "title": "Power mix",
  "theme": "TachyonLight",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "donut",
      "name": "",
      "parameters": {
        "innerRadius": 0.55
      },
      "data": {
        "kind": "sample",
        "sample": "tenSources",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,X=`{
  "version": 1,
  "title": "Power mix",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "donut",
      "name": "",
      "parameters": {
        "innerRadius": 0.55
      },
      "data": {
        "kind": "sample",
        "sample": "tenSources",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Z=`{
  "version": 1,
  "title": "Drawing tools",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "patterns": true,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk5",
        "count": 160,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Q=`{
  "version": 1,
  "title": "Drawing tools",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "drawings": true,
        "examples": true,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk5",
        "count": 160,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "keyboard",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,$=`{
  "version": 1,
  "title": "Drawing tools",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "examples": true,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk5",
        "count": 160,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ee=`{
  "version": 1,
  "title": "ErrorBars",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 12.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 4,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "errorbars",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "gappedErrors",
        "count": 13,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,te=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 12.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 4,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "errorbars",
      "name": "",
      "parameters": {
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "fiveErrors",
        "count": 13,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ne=`{
  "version": 1,
  "title": "Test hall: 100 stations, 100 000 tests",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "gantt",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "testHall",
        "count": 100000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,re=`{
  "version": 1,
  "title": "Test plan",
  "theme": "TachyonLight",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "gantt",
      "name": "",
      "parameters": {
        "collapsed": "Vibration"
      },
      "data": {
        "kind": "sample",
        "sample": "testPlan",
        "count": 13,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ie=`{
  "version": 1,
  "title": "Test plan",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "gantt",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "testPlan",
        "count": 13,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ae=`{
  "version": 1,
  "title": "GlowNeon",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#4CC9F0",
        "glow": 10,
        "glowIntensity": 0.8,
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F72585",
        "glow": 6,
        "glowIntensity": 0.6,
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,oe=`{
  "version": 1,
  "title": "Gradients",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 9.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "top",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 40,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "bottom",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 1,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "area",
      "name": "",
      "yAxis": "top",
      "parameters": {
        "colorFrom": 0,
        "colorTo": 40,
        "colormap": "Turbo",
        "valueColors": true
      },
      "data": {
        "kind": "sample",
        "sample": "gradientWave",
        "count": 200,
        "options": {}
      }
    },
    {
      "type": "bars",
      "name": "",
      "yAxis": "bottom",
      "parameters": {
        "corners": 8,
        "gradientFrom": "#FFB703",
        "gradientTo": "#F72585",
        "shadowColor": "#0000003C",
        "width": 0.6
      },
      "data": {
        "kind": "sample",
        "sample": "gradientRow",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,se=`{
  "version": 1,
  "title": "GridBands",
  "ownTheme": {
    "name": "Grid bands",
    "base": "TachyonDark",
    "values": {
      "surface.background": "#0B0E16",
      "surface.plotArea": "linear(#202D42, #0C121F)",
      "grid.major": "#AABEDC48",
      "grid.minor": "#AABEDC1C",
      "grid.band": "#6EA0DC14"
    }
  },
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Major and minor grid",
      "minimum": 0,
      "maximum": 12,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Wave",
      "parameters": {
        "color": "#5CC8FF",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "bandsWave",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ce=`{
  "version": 1,
  "title": "",
  "xDown": false,
  "group": "stacked",
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 2,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.2,
      "maximum": 1.2,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "stackedFirst",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {},
  "charts": [
    {
      "version": 1,
      "title": "",
      "xDown": false,
      "group": "stacked",
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 10,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "minimum": -120000,
          "maximum": 120000,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "series": [
        {
          "type": "line",
          "name": "",
          "parameters": {
            "color": "#F0825A",
            "thickness": 1.5
          },
          "data": {
            "kind": "sample",
            "sample": "stackedSecond",
            "count": 400,
            "options": {}
          }
        }
      ],
      "modifiers": [],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    },
    {
      "version": 1,
      "title": "",
      "xDown": false,
      "group": "stacked",
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 10,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "minimum": -30,
          "maximum": 30,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "series": [
        {
          "type": "line",
          "name": "",
          "parameters": {
            "color": "#6ED282",
            "thickness": 1.5
          },
          "data": {
            "kind": "sample",
            "sample": "stackedThird",
            "count": 400,
            "options": {}
          }
        }
      ],
      "modifiers": [],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    }
  ],
  "columns": 1
}
`,le=`{
  "version": 1,
  "title": "Small",
  "theme": "TachyonDark",
  "xDown": false,
  "group": "showroom",
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 20,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "groupSmall",
        "count": 2000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "measure",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {},
  "charts": [
    {
      "version": 1,
      "title": "Large",
      "theme": "TachyonDark",
      "xDown": false,
      "group": "showroom",
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 20,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": true
        }
      ],
      "series": [
        {
          "type": "line",
          "name": "",
          "parameters": {
            "thickness": 1.5
          },
          "data": {
            "kind": "sample",
            "sample": "groupLarge",
            "count": 2000,
            "options": {}
          }
        }
      ],
      "modifiers": [
        {
          "type": "zoompan",
          "parameters": {}
        },
        {
          "type": "rubberband",
          "parameters": {}
        },
        {
          "type": "crosshair",
          "parameters": {}
        },
        {
          "type": "measure",
          "parameters": {}
        }
      ],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    },
    {
      "version": 1,
      "title": "Medium",
      "theme": "TachyonDark",
      "xDown": false,
      "group": "showroom",
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 20,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": true
        }
      ],
      "series": [
        {
          "type": "line",
          "name": "",
          "parameters": {
            "thickness": 1.5
          },
          "data": {
            "kind": "sample",
            "sample": "groupMedium",
            "count": 2000,
            "options": {}
          }
        }
      ],
      "modifiers": [
        {
          "type": "zoompan",
          "parameters": {}
        },
        {
          "type": "rubberband",
          "parameters": {}
        },
        {
          "type": "crosshair",
          "parameters": {}
        },
        {
          "type": "measure",
          "parameters": {}
        }
      ],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    }
  ],
  "columns": 1
}
`,ue=`{
  "version": 1,
  "title": "268 million cells from a file",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Column",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Row",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "fileRaster",
      "name": "Value",
      "parameters": {
        "colormap": "Turbo",
        "reduction": "Maximum"
      },
      "data": {
        "kind": "sample",
        "sample": "testRaster",
        "count": 16384,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,de=`{
  "version": 1,
  "title": "A measurement inside a region",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "maskedheatmap",
      "name": "",
      "parameters": {
        "colormap": "Turbo"
      },
      "data": {
        "kind": "sample",
        "sample": "hillsInRegion",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,fe=`{
  "version": 1,
  "title": "A measurement inside a region",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "maskedheatmap",
      "name": "",
      "parameters": {
        "colormap": "Turbo"
      },
      "data": {
        "kind": "sample",
        "sample": "hillsInRegion",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,pe=`{
  "version": 1,
  "title": "HeatmapNonUniform",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "logarithmic",
      "title": "",
      "minimum": 1,
      "maximum": 10000,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "unevenheatmap",
      "name": "",
      "parameters": {
        "colormap": "Viridis",
        "logColors": true,
        "missingColor": "#C83C3C"
      },
      "data": {
        "kind": "sample",
        "sample": "decades",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,me=`{
  "version": 1,
  "title": "Heatmap4k",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "heatmap",
      "name": "",
      "parameters": {
        "colormap": "Inferno",
        "missingColor": "#5AC85A",
        "size": 8
      },
      "data": {
        "kind": "sample",
        "sample": "fineFieldWithHole",
        "count": 4096,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,he=`{
  "version": 1,
  "title": "Surface",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "surface3d",
      "name": "Surface 3D",
      "parameters": {
        "heightLines": 13,
        "onWalls": true,
        "size": 6,
        "zFrom": -1.5,
        "zTo": 2
      },
      "data": {
        "kind": "sample",
        "sample": "hills",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ge=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 12,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 1200,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "histogram",
      "name": "",
      "parameters": {
        "rule": "FreedmanDiaconis"
      },
      "data": {
        "kind": "sample",
        "sample": "exponential",
        "count": 5000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,_e=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {
        "horizontal": true
      },
      "data": {
        "kind": "sample",
        "sample": "barRows",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ve=`{
  "version": 1,
  "title": "Height lines with their values",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "contour",
      "name": "Height",
      "parameters": {
        "filled": true,
        "from": -1,
        "labels": true,
        "levels": 10,
        "size": 6,
        "to": 1.25
      },
      "data": {
        "kind": "sample",
        "sample": "hills",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ye=`{
  "version": 1,
  "title": "1 billion values from a 4 GB file",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Value",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "fileLine",
      "name": "Measurement",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "largeFile",
        "count": 1000000000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,be=`{
  "version": 1,
  "title": "Temperatures, live",
  "xDown": false,
  "xAxes": [
    {
      "id": "t",
      "kind": "numeric",
      "title": "Time in s",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "temperature",
      "kind": "numeric",
      "title": "Temperature in \\u00B0C",
      "minimum": 45,
      "maximum": 75,
      "isInverted": false,
      "isOpposite": true,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Inlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#4CC9F0",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "live",
        "sample": "temperature1",
        "count": 3000,
        "options": {
          "rate": 50
        }
      }
    },
    {
      "type": "line",
      "name": "Core",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FFBE0B",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "live",
        "sample": "temperature2",
        "count": 3000,
        "options": {
          "rate": 50
        }
      }
    },
    {
      "type": "line",
      "name": "Outlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#F72585",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "live",
        "sample": "temperature3",
        "count": 3000,
        "options": {
          "rate": 50
        }
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,xe=`{
  "version": 1,
  "title": "Temperatures",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "t",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 28.4,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "temperature",
      "kind": "numeric",
      "title": "Temperature in \\u00B0C",
      "minimum": 45,
      "maximum": 75,
      "isInverted": false,
      "isOpposite": true,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Inlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#4CC9F0",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "recordedTemperature1",
        "count": 285,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Core",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FFBE0B",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "recordedTemperature2",
        "count": 285,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Outlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#F72585",
        "lastValue": true,
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "recordedTemperature3",
        "count": 285,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Se=`{
  "version": 1,
  "title": "Legend",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Druck",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Versteckt",
      "parameters": {
        "color": "#F0825A",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13Cosine",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Temperatur",
      "parameters": {
        "color": "#6ED282",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "slowCosineHalf",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "legend",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ce=`{
  "version": 1,
  "title": "Test bench",
  "xDown": false,
  "xAxes": [
    {
      "id": "t",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 60,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "temperature",
      "kind": "numeric",
      "title": "Temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "pressure",
      "kind": "numeric",
      "title": "Pressure in bar",
      "minimum": 0,
      "maximum": 12,
      "isInverted": false,
      "isOpposite": true,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Inlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FFBE0B",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench1",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Core",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FB5607",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench2",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Outlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench3",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Pump",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#4CC9F0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench4",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Filter",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#3A86FF",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench5",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Valve",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#06D6A0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench6",
        "count": 601,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {
        "values": true
      }
    }
  ],
  "legend": {
    "title": "Temperatures",
    "placement": "TopLeft",
    "series": "Inlet, Core, Outlet"
  },
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "secondLegend": {
    "title": "Pressures",
    "placement": "Bottom",
    "series": "Pump, Filter, Valve"
  },
  "scene": {}
}
`,we=`{
  "version": 1,
  "title": "LineBasic",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "thickness": 4
      },
      "data": {
        "kind": "sample",
        "sample": "wave13Cosine",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#6ED282",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "circle",
        "count": 121,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Te=`{
  "version": 1,
  "title": "LineDash",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "dash": "Long dashes",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "dash": "Sparse dots",
        "thickness": 3
      },
      "data": {
        "kind": "sample",
        "sample": "fastCosineHalf",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#6ED282",
        "dash": "Long dash dot",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "ramp",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ee=`{
  "version": 1,
  "title": "LineFifoWrap",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 301,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "vibration",
        "count": 200000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,De=`{
  "version": 1,
  "title": "LineGaps",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wavesWithHoles",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "style": "step",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wavesWithHolesTurned",
        "count": 60,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Oe=`{
  "version": 1,
  "title": "LineStep",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "wave11",
        "count": 25,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "style": "step",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave11",
        "count": 25,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ke=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Sine",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ae=`{
  "version": 1,
  "title": "Live: 50,000 points per second",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Value",
      "minimum": -2,
      "maximum": 2,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Fixed",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "fixedCurve",
        "count": 2000,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Live",
      "parameters": {
        "color": "#F0825A",
        "thickness": 1
      },
      "data": {
        "kind": "live",
        "sample": "liveNoisy",
        "count": 1000000,
        "options": {
          "rate": 50000
        }
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "axisdrag",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    },
    {
      "type": "legend",
      "parameters": {}
    },
    {
      "type": "keyboard",
      "parameters": {}
    },
    {
      "type": "selection",
      "parameters": {
        "lasso": true
      }
    },
    {
      "type": "measure",
      "parameters": {}
    },
    {
      "type": "diagnostics",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": true,
  "annotations": [],
  "scene": {}
}
`,je=`{
  "version": 1,
  "title": "LogAxis",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "hide",
      "kind": "logarithmic",
      "title": "",
      "minimum": 0.01,
      "maximum": 10000,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "clamp",
      "kind": "logarithmic",
      "title": "",
      "minimum": 1,
      "maximum": 1024,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 1,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 2,
      "nonPositive": "Clamp",
      "floor": 1,
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "sym",
      "kind": "logarithmic",
      "title": "",
      "minimum": -1000,
      "maximum": 1000,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 2,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "SymLog",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "yAxis": "hide",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "logDecay",
        "count": 200,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "yAxis": "clamp",
      "parameters": {
        "color": "#F0825A",
        "size": 4
      },
      "data": {
        "kind": "sample",
        "sample": "logSteps",
        "count": 200,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "yAxis": "sym",
      "parameters": {
        "color": "#6ED282",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "logBoth",
        "count": 200,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Me=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "logarithmic",
      "title": "",
      "minimum": 0.01,
      "maximum": 10000,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "fallingPower",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ne=`{
  "version": 1,
  "title": "Temperature over speed and load",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "map3d",
      "name": "Map from measurements",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "engineMap",
        "count": 160,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "0..6000",
    "xTitle": "Speed in rpm",
    "yRange": "0..100",
    "yTitle": "Load in %",
    "zRange": "60..120",
    "zTitle": "Temperature in \\u00B0C"
  }
}
`,Pe=`{
  "version": 1,
  "title": "Market profile",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "levels": 40,
        "profile": true,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk11",
        "count": 200,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Fe=`{
  "version": 1,
  "title": "Volume per price level of the visible days",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "levels": 40,
        "profile": true,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk11",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ie=`{
  "version": 1,
  "title": "Highest value along each ray",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "volume3d",
      "name": "Volume",
      "parameters": {
        "colormap": "Inferno",
        "mode": "Maximum",
        "size": 2,
        "sliceThreshold": 0.05,
        "slices": false,
        "start": -1
      },
      "data": {
        "kind": "sample",
        "sample": "layeredBody",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,Le=`{
  "version": 1,
  "title": "MeasureCursors",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "measure",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Re=`{
  "version": 1,
  "title": "Medical analysis (profile, histogram)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalAnalysis",
      "name": "Medical analysis (profile, histogram)",
      "parameters": {
        "histogram": false,
        "profile": false,
        "segmentation": false,
        "slice": true,
        "toolBar": false,
        "volume": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ze=`{
  "version": 1,
  "title": "Medical analysis (profile, histogram)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalAnalysis",
      "name": "Medical analysis (profile, histogram)",
      "parameters": {
        "segmentation": false,
        "title3d": "Head phantom (synthetic)",
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Be=`{
  "version": 1,
  "title": "Medical image",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headAxial",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ve=`{
  "version": 1,
  "title": "Medical image",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headCoronal",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,He=`{
  "version": 1,
  "title": "Medical MPR (linked)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalMpr",
      "name": "Medical MPR (linked)",
      "parameters": {
        "segmentation": false,
        "title3d": "Thorax phantom (synthetic)",
        "toolBar": false
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ue=`{
  "version": 1,
  "title": "Medical oblique and curved",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalReformat",
      "name": "Medical oblique and curved",
      "parameters": {
        "axial": false,
        "curved": true,
        "oblique": false,
        "toolBar": false,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,We=`{
  "version": 1,
  "title": "Medical analysis (profile, histogram)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalAnalysis",
      "name": "Medical analysis (profile, histogram)",
      "parameters": {
        "histogram": true,
        "profile": false,
        "segmentation": false,
        "slice": false,
        "toolBar": false,
        "volume": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ge=`{
  "version": 1,
  "title": "Medical image",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headAxial",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ke=`{
  "version": 1,
  "title": "Medical image",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "measurements": true,
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headAxial",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,qe=`{
  "version": 1,
  "title": "Medical image",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "measurements": true,
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headAxial",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Je=`{
  "version": 1,
  "title": "Medical MPR (linked)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalMpr",
      "name": "Medical MPR (linked)",
      "parameters": {
        "toolBar": false
      },
      "data": {
        "kind": "sample",
        "sample": "headPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ye=`{
  "version": 1,
  "title": "Medical oblique and curved",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalReformat",
      "name": "Medical oblique and curved",
      "parameters": {
        "title3d": "Thorax phantom (synthetic)",
        "toolBar": false
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Xe=`{
  "version": 1,
  "title": "Medical oblique and curved",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalReformat",
      "name": "Medical oblique and curved",
      "parameters": {
        "axial": false,
        "curved": false,
        "oblique": true,
        "toolBar": false,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ze=`{
  "version": 1,
  "title": "Medical analysis (profile, histogram)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalAnalysis",
      "name": "Medical analysis (profile, histogram)",
      "parameters": {
        "histogram": false,
        "profile": true,
        "segmentation": false,
        "slice": false,
        "toolBar": false,
        "volume": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Qe=`{
  "version": 1,
  "title": "Medical oblique and curved",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalReformat",
      "name": "Medical oblique and curved",
      "parameters": {
        "axial": true,
        "curved": false,
        "oblique": false,
        "toolBar": false,
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,$e=`{
  "version": 1,
  "title": "Medical image",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalImage",
      "name": "Medical image",
      "parameters": {
        "toolBar": false,
        "window": "Brain"
      },
      "data": {
        "kind": "sample",
        "sample": "headSagittal",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,et=`{
  "version": 1,
  "title": "Medical plane (MPR)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalSlice",
      "name": "Medical plane (MPR)",
      "parameters": {
        "plane": "Axial",
        "segmentation": false,
        "toolBar": false,
        "window": "Lung"
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,tt=`{
  "version": 1,
  "title": "Medical plane (MPR)",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "medicalSlice",
      "name": "Medical plane (MPR)",
      "parameters": {
        "plane": "Coronal",
        "segmentation": false,
        "toolBar": false,
        "window": "Lung"
      },
      "data": {
        "kind": "sample",
        "sample": "thoraxPhantom",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,nt=`{
  "version": 1,
  "title": "Knot of tube, colored by height",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {
        "colorBy": "Height",
        "colormap": "Viridis",
        "colorsFollow": false,
        "gloss": 0.4,
        "scaleFrom": -1.4,
        "scaleTitle": "Height in m",
        "scaleTo": 1.4,
        "sharpness": 48
      },
      "data": {
        "kind": "sample",
        "sample": "tubeKnot",
        "count": 4000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-2.99531..3.630977",
    "xTitle": "x in m",
    "yRange": "-3.313152..3.313136",
    "yTitle": "y in m",
    "zRange": "-3.313141..3.313146",
    "zTitle": "z in m"
  }
}
`,rt=`{
  "version": 1,
  "title": "Pipe bend, wall temperature in \\u00B0C",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {
        "colorBy": "Values",
        "colormap": "Turbo",
        "colorsFollow": false,
        "gloss": 0.3,
        "scaleFrom": 55,
        "scaleTitle": "\\u00B0C",
        "scaleTo": 115
      },
      "data": {
        "kind": "sample",
        "sample": "pipeBend",
        "count": 96,
        "options": {}
      }
    },
    {
      "type": "scatter3d",
      "name": "Scatter 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "pipeSensors",
        "count": 9,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "planes": "0 1 0 @ -0.05",
    "xRange": "-1.25..126.25",
    "xTitle": "x in mm",
    "yRange": "-63.75..63.75",
    "yTitle": "y in mm",
    "zRange": "-26.25..101.25",
    "zTitle": "z in mm"
  }
}
`,it=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "network",
      "name": "",
      "parameters": {
        "secondMarker": 1700000000
      },
      "data": {
        "kind": "sample",
        "sample": "filter",
        "count": 801,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,at=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "network",
      "name": "",
      "parameters": {
        "failing": true,
        "secondMarker": 1700000000
      },
      "data": {
        "kind": "sample",
        "sample": "filter",
        "count": 801,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ot=`{
  "version": 1,
  "title": "Objects inside a volume",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "volume3d",
      "name": "Volume",
      "parameters": {
        "size": 2,
        "slices": false,
        "start": -1,
        "transfer": "Tissue and spots"
      },
      "data": {
        "kind": "sample",
        "sample": "layeredBody",
        "count": 128,
        "options": {}
      }
    },
    {
      "type": "line3d",
      "name": "Line 3D",
      "parameters": {
        "width": 3
      },
      "data": {
        "kind": "sample",
        "sample": "greenSpiral",
        "count": 400,
        "options": {}
      }
    },
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "saddleMesh",
        "count": 96,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,st=`{
  "version": 1,
  "title": "Share price as OHLC bars",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "falling": "#E69F00",
        "rising": "#0072B2",
        "style": "Ohlc",
        "volume": false
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk3",
        "count": 120,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ct=`{
  "version": 1,
  "title": "Share price",
  "theme": "TachyonLight",
  "xDown": false,
  "xAxes": [
    {
      "id": "time",
      "kind": "dateTime",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "price",
      "kind": "numeric",
      "title": "Price",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "candles",
      "name": "",
      "parameters": {
        "style": "Ohlc"
      },
      "data": {
        "kind": "sample",
        "sample": "dailyWalk",
        "count": 90,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,lt=`{
  "version": 1,
  "title": "One plane cuts every kind of data",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "scatter3d",
      "name": "Scatter 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeClouds",
        "count": 3000,
        "options": {}
      }
    },
    {
      "type": "line3d",
      "name": "Line 3D",
      "parameters": {
        "width": 2.5
      },
      "data": {
        "kind": "sample",
        "sample": "spiralPath",
        "count": 4000,
        "options": {}
      }
    },
    {
      "type": "columns3d",
      "name": "Columns 3D",
      "parameters": {
        "baseline": -1,
        "size": 2,
        "start": -1
      },
      "data": {
        "kind": "sample",
        "sample": "slopeRaster",
        "count": 8,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "planes": "-1 -0.4 0 @ -0.1",
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,ut=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "oscilloscope",
      "name": "",
      "parameters": {
        "channels": 4,
        "positions": "3, 1, -1, -3",
        "signals": "Sine, Square, Burst, Triangle",
        "volts": "1, 0.5, 0.5, 0.5"
      },
      "data": {
        "kind": "sample",
        "sample": "scope",
        "count": 5000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,dt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "oscilloscope",
      "name": "",
      "parameters": {
        "channels": 4,
        "live": true,
        "positions": "3, 1, -1, -3",
        "signals": "Sine, Square, Burst, Triangle",
        "volts": "1, 0.5, 0.5, 0.5"
      },
      "data": {
        "kind": "sample",
        "sample": "scope",
        "count": 5000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ft=`{
  "version": 1,
  "title": "Overview",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 3,
      "maximum": 6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Signal",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "overviewSignal",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": true,
  "annotations": [],
  "scene": {}
}
`,pt=`{
  "version": 1,
  "title": "Harbor, a theme from JSON",
  "ownTheme": {
    "name": "Harbor",
    "base": "TachyonDark",
    "values": {
      "surface.background": "#0B0E16",
      "surface.plotArea": "linear(#202D42, #0C121F)",
      "surface.border": "#2C3A52",
      "grid.major": "#AABEDC48",
      "grid.minor": "#AABEDC1C",
      "grid.band": "#6EA0DC14",
      "axis.line": "#4A5A74",
      "axis.tick": "#4A5A74",
      "axis.label": "#A9B8CF",
      "axis.title": "#E3EAF5",
      "palette": "#5CC8FF, #FFB454, #7EE0A1, #FF7A90"
    }
  },
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time (s)",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Level",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Tide",
      "parameters": {
        "color": "#5CC8FF",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "tide",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Swell",
      "parameters": {
        "color": "#FFB454",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "swell",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Ripple",
      "parameters": {
        "color": "#7EE0A1",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "ripple",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "legend": {
    "title": "",
    "placement": "TopRight",
    "series": ""
  },
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,mt=`{
  "version": 1,
  "title": "ParallelCoordinates",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "parallel",
      "name": "",
      "parameters": {
        "color": "#50AAF032",
        "names": "Volt, Strom, Temp, Druck, Hz, dB"
      },
      "data": {
        "kind": "sample",
        "sample": "sixColumns",
        "count": 2000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ht=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "parallel",
      "name": "",
      "parameters": {
        "names": "V, A, \\u00B0C, hPa, Hz, dB"
      },
      "data": {
        "kind": "sample",
        "sample": "loads",
        "count": 20000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,gt=`{
  "version": 1,
  "title": "Path of a particle, live",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "line3d",
      "name": "Line 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "particlePathLive",
        "count": 100000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-25..25",
    "xTitle": "x",
    "yRange": "-30..30",
    "yTitle": "y",
    "zRange": "0..55",
    "zTitle": "z"
  }
}
`,_t=`{
  "version": 1,
  "title": "Path of a particle",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "line3d",
      "name": "Line 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "particlePath",
        "count": 200000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-25..25",
    "xTitle": "x",
    "yRange": "-30..30",
    "yTitle": "y",
    "zRange": "0..55",
    "zTitle": "z"
  }
}
`,vt=`{
  "version": 1,
  "title": "Power mix",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "pie3d",
      "name": "Pie 3D",
      "parameters": {
        "exploded": 1
      },
      "data": {
        "kind": "sample",
        "sample": "tenSources",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,yt=`{
  "version": 1,
  "title": "Power mix",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "pie",
      "name": "",
      "parameters": {
        "exploded": 1
      },
      "data": {
        "kind": "sample",
        "sample": "tenSources",
        "count": 10,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,bt=`{
  "version": 1,
  "title": "Surface against a limit of 0.9",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "surface3d",
      "name": "Surface 3D",
      "parameters": {
        "limit": true,
        "limitLine": true,
        "limitValue": 0.9,
        "size": 6,
        "zFrom": -1.5,
        "zTo": 2
      },
      "data": {
        "kind": "sample",
        "sample": "hills",
        "count": 128,
        "options": {}
      }
    },
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {
        "color": "#3A86FF",
        "gloss": 0,
        "opacity": 0.25
      },
      "data": {
        "kind": "sample",
        "sample": "testZone",
        "count": 1,
        "options": {}
      }
    },
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {
        "color": "#06D6A0",
        "gloss": 0.2,
        "opacity": 0.6
      },
      "data": {
        "kind": "sample",
        "sample": "slantedArea",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "0..6",
    "xTitle": "x",
    "yRange": "0..6",
    "yTitle": "y",
    "zRange": "-1.5..2",
    "zTitle": "z"
  }
}
`,xt=`{
  "version": 1,
  "title": "PointCloud50M",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "density": true,
        "densityColormap": "Inferno",
        "size": 7
      },
      "data": {
        "kind": "sample",
        "sample": "cloud50M",
        "count": 50000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,St=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "polar",
      "name": "",
      "parameters": {
        "radius": 10,
        "spokes": 8
      },
      "data": {
        "kind": "sample",
        "sample": "lobe",
        "count": 361,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ct=`{
  "version": 1,
  "title": "Polygons with holes",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "polygons",
      "name": "",
      "parameters": {
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "holedShapes",
        "count": 3,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,wt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "radar",
      "name": "",
      "parameters": {
        "radius": 100
      },
      "data": {
        "kind": "sample",
        "sample": "scores",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Tt=`{
  "version": 1,
  "title": "Heatmap 4096 \\u00D7 4096",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "heatmap",
      "name": "Value",
      "parameters": {
        "colormap": "Inferno",
        "size": 8
      },
      "data": {
        "kind": "sample",
        "sample": "fineField",
        "count": 4096,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "axisdrag",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {},
  "charts": [
    {
      "version": 1,
      "title": "Spectrogram, 60 rows per second",
      "theme": "TachyonDark",
      "xDown": false,
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 1024,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "minimum": -512,
          "maximum": 0,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "series": [
        {
          "type": "spectrogram",
          "name": "Level",
          "parameters": {
            "colorRange": "-0.1..1.1",
            "colormap": "Plasma",
            "live": true,
            "rate": 60
          },
          "data": {
            "kind": "sample",
            "sample": "steadyTone",
            "count": 1024,
            "options": {}
          }
        }
      ],
      "modifiers": [
        {
          "type": "zoompan",
          "parameters": {}
        },
        {
          "type": "axisdrag",
          "parameters": {}
        },
        {
          "type": "tooltip",
          "parameters": {}
        }
      ],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    },
    {
      "version": 1,
      "title": "Contour, filled",
      "theme": "TachyonDark",
      "xDown": false,
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": true
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": true
        }
      ],
      "series": [
        {
          "type": "contour",
          "name": "Height",
          "parameters": {
            "filled": true,
            "from": -1,
            "labels": false,
            "levels": 10,
            "size": 6,
            "to": 1.25
          },
          "data": {
            "kind": "sample",
            "sample": "hills",
            "count": 256,
            "options": {}
          }
        }
      ],
      "modifiers": [
        {
          "type": "zoompan",
          "parameters": {}
        },
        {
          "type": "rubberband",
          "parameters": {}
        }
      ],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    },
    {
      "version": 1,
      "title": "5 million points: zoom in for markers",
      "theme": "TachyonDark",
      "xDown": false,
      "xAxes": [
        {
          "id": "x",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 10,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "yAxes": [
        {
          "id": "y",
          "kind": "numeric",
          "title": "",
          "minimum": 0,
          "maximum": 10,
          "isInverted": false,
          "isOpposite": false,
          "skipsWeekends": false,
          "categories": "",
          "crossesZero": false,
          "breaks": "",
          "pane": 0,
          "paneWeight": 1,
          "isHidden": false,
          "logBase": 10,
          "nonPositive": "Hide",
          "labelRotation": 0,
          "isAutoRange": false
        }
      ],
      "series": [
        {
          "type": "scatter",
          "name": "Points",
          "parameters": {
            "density": true,
            "densityColormap": "Inferno",
            "size": 4
          },
          "data": {
            "kind": "sample",
            "sample": "cloud50M",
            "count": 5000000,
            "options": {}
          }
        }
      ],
      "modifiers": [
        {
          "type": "zoompan",
          "parameters": {}
        },
        {
          "type": "rubberband",
          "parameters": {}
        },
        {
          "type": "tooltip",
          "parameters": {}
        }
      ],
      "exportMenu": false,
      "overview": false,
      "annotations": [],
      "scene": {}
    }
  ],
  "columns": 2
}
`,Et=`{
  "version": 1,
  "title": "10 million values per second, recorded on the disk",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Value",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "fileLine",
      "name": "Measurement",
      "parameters": {
        "color": "#50AAF0",
        "refining": false,
        "thickness": 1
      },
      "data": {
        "kind": "sample",
        "sample": "recording",
        "count": 1140850688,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Dt=`{
  "version": 1,
  "title": "Rollover",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Druck",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Soll",
      "parameters": {
        "color": "#6ED282",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13Raised",
        "count": 240,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Temperatur",
      "parameters": {
        "color": "#F0825A",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "slowCosine",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "rollover",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ot=`{
  "version": 1,
  "title": "A peak and the small values beside it",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 20,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Counts",
      "minimum": 0,
      "maximum": 1010,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "45..960",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Counts",
      "parameters": {
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "peakBeside",
        "count": 2000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,kt=`{
  "version": 1,
  "title": "A peak and the small values beside it",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 20,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Counts",
      "minimum": 0,
      "maximum": 1010,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "45..960",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Counts",
      "parameters": {
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "peakBeside",
        "count": 2000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,At=`{
  "version": 1,
  "title": "200 million points from a file",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "X",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "pointDensity",
      "name": "Points",
      "parameters": {
        "colormap": "Inferno",
        "log": true
      },
      "data": {
        "kind": "sample",
        "sample": "cloudFile",
        "count": 200000000,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,jt=`{
  "version": 1,
  "title": "ScatterMarkers",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 7,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 2,
        "borderColor": "#0A0F18",
        "color": "#50AAF0",
        "marker": "Circle",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow1",
        "count": 9,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 0,
        "borderColor": "#0A0F18",
        "color": "#F0825A",
        "marker": "Square",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow2",
        "count": 9,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 0,
        "borderColor": "#0A0F18",
        "color": "#6ED282",
        "marker": "Triangle",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow3",
        "count": 9,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 0,
        "borderColor": "#0A0F18",
        "color": "#DCB446",
        "marker": "Diamond",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow4",
        "count": 9,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 0,
        "borderColor": "#0A0F18",
        "color": "#B478E6",
        "marker": "Cross",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow5",
        "count": 9,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 0,
        "borderColor": "#0A0F18",
        "color": "#50D2CD",
        "marker": "Plus",
        "size": 16
      },
      "data": {
        "kind": "sample",
        "sample": "markerRow6",
        "count": 9,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Mt=`{
  "version": 1,
  "title": "Three clouds",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "scatter3d",
      "name": "Scatter 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeClouds",
        "count": 10000000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,Nt=`{
  "version": 1,
  "title": "Three clouds",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "scatter3d",
      "name": "Scatter 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeClouds",
        "count": 3000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,Pt=`{
  "version": 1,
  "title": "ScatterPerPointColor",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 19,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 11,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bubbles",
      "name": "",
      "parameters": {
        "color": "#50AAF0"
      },
      "data": {
        "kind": "sample",
        "sample": "colorGrid",
        "count": 180,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ft=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "size": 6
      },
      "data": {
        "kind": "sample",
        "sample": "cloud",
        "count": 40,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,It=`{
  "version": 1,
  "title": "Selection",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "size": 5
      },
      "data": {
        "kind": "sample",
        "sample": "randomPoints",
        "count": 400,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "selection",
      "parameters": {
        "lasso": true
      }
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Lt=`{
  "version": 1,
  "title": "Test bench",
  "xDown": false,
  "xAxes": [
    {
      "id": "t",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 60,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "temperature",
      "kind": "numeric",
      "title": "Temperature in \\u00B0C",
      "minimum": 0,
      "maximum": 120,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    },
    {
      "id": "pressure",
      "kind": "numeric",
      "title": "Pressure in bar",
      "minimum": 0,
      "maximum": 12,
      "isInverted": false,
      "isOpposite": true,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Inlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FFBE0B",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench1",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Core",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#FB5607",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench2",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Outlet",
      "xAxis": "t",
      "yAxis": "temperature",
      "parameters": {
        "color": "#F72585",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench3",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Pump",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#4CC9F0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench4",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Filter",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#3A86FF",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench5",
        "count": 601,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Valve",
      "xAxis": "t",
      "yAxis": "pressure",
      "parameters": {
        "color": "#06D6A0",
        "thickness": 1.5
      },
      "data": {
        "kind": "sample",
        "sample": "bench6",
        "count": 601,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {
        "values": true
      }
    }
  ],
  "legend": {
    "title": "Temperatures",
    "placement": "TopLeft",
    "series": "Inlet, Core, Outlet"
  },
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "secondLegend": {
    "title": "Pressures",
    "placement": "Bottom",
    "series": "Pump, Filter, Valve"
  },
  "scene": {}
}
`,Rt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "smith",
      "name": "",
      "parameters": {
        "marker": 100
      },
      "data": {
        "kind": "sample",
        "sample": "seriesCircuit",
        "count": 200,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,zt=`{
  "version": 1,
  "title": "Smith",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "smith",
      "name": "",
      "parameters": {
        "marker": 100
      },
      "data": {
        "kind": "sample",
        "sample": "seriesCircuit",
        "count": 200,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Bt=`{
  "version": 1,
  "title": "Spectrogram",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Frequency",
      "minimum": 0,
      "maximum": 256,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -256,
      "maximum": 0,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "spectrogram",
      "name": "",
      "parameters": {
        "colorRange": "-0.1..1.1",
        "colormap": "Plasma",
        "missingColor": "#282828"
      },
      "data": {
        "kind": "sample",
        "sample": "wanderingTone",
        "count": 256,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Vt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "spectrum",
      "name": "",
      "parameters": {
        "marker": -1
      },
      "data": {
        "kind": "sample",
        "sample": "noisyCarriers",
        "count": 1500,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ht=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "spectrum",
      "name": "",
      "parameters": {
        "historyBelow": true,
        "live": true,
        "marker": -1,
        "maskLevel": -9
      },
      "data": {
        "kind": "sample",
        "sample": "noisyCarriers",
        "count": 1500,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Ut=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "style": "spline",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 14,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Wt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 9,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "stackedarea",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeLayers",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Gt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 5.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 14,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "",
      "parameters": {
        "layout": "Stacked"
      },
      "data": {
        "kind": "sample",
        "sample": "barRows",
        "count": 6,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Kt=`{
  "version": 1,
  "title": "Stem",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 41,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 3,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "stems",
      "name": "",
      "parameters": {
        "color": "#F0825A",
        "headSize": 6
      },
      "data": {
        "kind": "sample",
        "sample": "fadingPulses",
        "count": 41,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,qt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -1,
      "maximum": 41,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -0.5,
      "maximum": 3,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "stems",
      "name": "",
      "parameters": {
        "headSize": 6
      },
      "data": {
        "kind": "sample",
        "sample": "fadingPulses",
        "count": 41,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Jt=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "style": "step",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "steps",
        "count": 60,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Yt=`{
  "version": 1,
  "title": "Monitor, 4 channels \\u00D7 25 000 samples per second",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "monitor",
      "name": "",
      "parameters": {
        "gap": 0.03,
        "live": true,
        "mode": "Stepping",
        "names": "ECG I, ECG II, Pleth, Resp",
        "ranges": "-0.6..1.4, -0.6..1.4, -0.1..1.1, -1.2..1.2",
        "rate": 25000
      },
      "data": {
        "kind": "sample",
        "sample": "patient",
        "count": 2,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "axisdrag",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Xt=`{
  "version": 1,
  "title": "Stepping",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "monitor",
      "name": "",
      "parameters": {
        "gap": 0.03,
        "live": false,
        "mode": "Stepping",
        "names": "ECG I, ECG II, Pleth, Resp",
        "ranges": "-0.6..1.4, -0.6..1.4, -0.1..1.1, -1.2..1.2",
        "rate": 25000
      },
      "data": {
        "kind": "sample",
        "sample": "patient",
        "count": 210000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Zt=`{
  "version": 1,
  "title": "Surface",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "surface3d",
      "name": "Surface 3D",
      "parameters": {
        "size": 6,
        "zFrom": -1.5,
        "zTo": 2
      },
      "data": {
        "kind": "sample",
        "sample": "hills",
        "count": 4096,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Qt=`{
  "version": 1,
  "title": "Surface of equal value",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "volume3d",
      "name": "Volume",
      "parameters": {
        "isoAt": 0.45,
        "mode": "Surface",
        "size": 2,
        "slices": false,
        "start": -1
      },
      "data": {
        "kind": "sample",
        "sample": "layeredBody",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "planes": "1 1 0 @ -0.1",
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,$t=`{
  "version": 1,
  "title": "Surface",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "hillMesh",
        "count": 96,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,en=`{
  "version": 1,
  "title": "Monitor, 4 channels \\u00D7 25 000 samples per second",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "monitor",
      "name": "",
      "parameters": {
        "gap": 0.03,
        "live": true,
        "mode": "Sweep",
        "names": "ECG I, ECG II, Pleth, Resp",
        "ranges": "-0.6..1.4, -0.6..1.4, -0.1..1.1, -1.2..1.2",
        "rate": 25000
      },
      "data": {
        "kind": "sample",
        "sample": "patient",
        "count": 2,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "axisdrag",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,tn=`{
  "version": 1,
  "title": "Sweep",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "monitor",
      "name": "",
      "parameters": {
        "gap": 0.03,
        "live": false,
        "mode": "Sweep",
        "names": "ECG I, ECG II, Pleth, Resp",
        "ranges": "-0.6..1.4, -0.6..1.4, -0.1..1.1, -1.2..1.2",
        "rate": 25000
      },
      "data": {
        "kind": "sample",
        "sample": "patient",
        "count": 210000,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,nn=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "ternary",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "randomMixture",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,rn=`{
  "version": 1,
  "title": "Fonts: Roboto Slab, bold and italic",
  "theme": "TachyonDark",
  "titleFont": {
    "family": "Roboto Slab",
    "bold": true,
    "italic": false
  },
  "axisFont": {
    "family": "Default",
    "bold": false,
    "italic": true
  },
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time in s",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Level",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "Wave",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "annotationedit",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [
    {
      "type": "hline",
      "parameters": {
        "color": "#F05A5AFF",
        "label": "Bold label",
        "labelBold": true,
        "labelPlace": "End",
        "y": 1.1
      }
    },
    {
      "type": "vline",
      "parameters": {
        "color": "#6ED282FF",
        "label": "Italic label",
        "labelItalic": true,
        "x": 6
      }
    },
    {
      "type": "hline",
      "parameters": {
        "color": "#F0A03CFF",
        "label": "Roboto Slab, bold italic",
        "labelBold": true,
        "labelFont": "Roboto Slab",
        "labelItalic": true,
        "labelPlace": "Start",
        "y": -1.2
      }
    }
  ],
  "scene": {}
}
`,an=`{
  "version": 1,
  "title": "Theme preview",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Signal",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#4CC9F0",
        "thickness": 2.5
      },
      "data": {
        "kind": "sample",
        "sample": "previewWave",
        "count": 180,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 1.5,
        "borderColor": "#0E1117",
        "color": "#F72585",
        "size": 9
      },
      "data": {
        "kind": "sample",
        "sample": "previewMarks",
        "count": 18,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,on=`{
  "version": 1,
  "title": "ThemeHighContrast",
  "theme": "HighContrast",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#FFFF00",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#00FFFF",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,sn=`{
  "version": 1,
  "title": "ThemeInstrument",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F5D63C",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#46D778",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,cn=`{
  "version": 1,
  "title": "Theme preview",
  "theme": "TachyonLight",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "Signal",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#0077B6",
        "thickness": 2.5
      },
      "data": {
        "kind": "sample",
        "sample": "previewWave",
        "count": 180,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "",
      "parameters": {
        "border": 1.5,
        "borderColor": "#F4F6FA",
        "color": "#D81B60",
        "size": 9
      },
      "data": {
        "kind": "sample",
        "sample": "previewMarks",
        "count": 18,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,ln=`{
  "version": 1,
  "title": "ThemeNeon",
  "theme": "Neon",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#4CC9F0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#F72585",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,un=`{
  "version": 1,
  "title": "ThemePaper",
  "theme": "Paper",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#000000",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#555555",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,dn=`{
  "version": 1,
  "title": "ThemeSignal",
  "theme": "Signal",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#E90029",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "pureSine",
        "count": 300,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#333333",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "shortCosine",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,fn=`{
  "version": 1,
  "title": "Through a body",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "volume3d",
      "name": "Volume",
      "parameters": {
        "size": 2,
        "slices": false,
        "start": -1,
        "transfer": "Tissue and spots"
      },
      "data": {
        "kind": "sample",
        "sample": "layeredBody",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,pn=`{
  "version": 1,
  "title": "Tiles from a server of your choice",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -3.141592653589793,
      "maximum": 3.141592653589793,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": true,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -3.1313013314716462,
      "maximum": 3.131301331471645,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": true,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "tileMap",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "world",
        "count": 1,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,mn=`{
  "version": 1,
  "title": "4096 \\u00D7 4096 cells of their own sizes",
  "xDown": false,
  "xAxes": [
    {
      "id": "frequency",
      "kind": "logarithmic",
      "title": "Frequency in Hz",
      "minimum": 1,
      "maximum": 10000,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "depth",
      "kind": "numeric",
      "title": "Depth in m",
      "minimum": 0,
      "maximum": 100,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "unevenheatmap",
      "name": "",
      "parameters": {
        "colormap": "Turbo"
      },
      "data": {
        "kind": "sample",
        "sample": "fineCells",
        "count": 4096,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "crosshair",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,hn=`{
  "version": 1,
  "title": "Sales per quarter",
  "theme": "TachyonDark",
  "xDown": false,
  "xAxes": [
    {
      "id": "quarter",
      "kind": "numeric",
      "title": "Quarter",
      "minimum": -0.6,
      "maximum": 7.6,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "sales",
      "kind": "numeric",
      "title": "Sales in k\\u20AC",
      "minimum": 0,
      "maximum": 110,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "bars",
      "name": "North and South",
      "parameters": {
        "values": true
      },
      "data": {
        "kind": "sample",
        "sample": "quarters",
        "count": 8,
        "options": {}
      }
    },
    {
      "type": "line",
      "name": "Target",
      "parameters": {
        "thickness": 2,
        "values": true
      },
      "data": {
        "kind": "sample",
        "sample": "quarterTarget",
        "count": 8,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,gn=`{
  "version": 1,
  "title": "Surface",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "model3d",
      "name": "Model 3D",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "hillMesh",
        "count": 96,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": true,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,_n=`{
  "version": 1,
  "title": "",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "category",
      "title": "",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "Normal, Skewed, Two peaks",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": 0,
      "maximum": 8,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "violin",
      "name": "",
      "parameters": {},
      "data": {
        "kind": "sample",
        "sample": "threeGroups",
        "count": 300,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,vn=`{
  "version": 1,
  "title": "Slices through a body",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "volume3d",
      "name": "Volume",
      "parameters": {
        "size": 2,
        "sliceThreshold": 0.04,
        "start": -1
      },
      "data": {
        "kind": "sample",
        "sample": "layeredBody",
        "count": 512,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {
    "xRange": "-1..1",
    "xTitle": "x",
    "yRange": "-1..1",
    "yTitle": "y",
    "zRange": "-1..1",
    "zTitle": "z"
  }
}
`,yn=`{
  "version": 1,
  "title": "Spectrum with 3D waterfall",
  "theme": "Instrument",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "x",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "y",
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": true
    }
  ],
  "series": [
    {
      "type": "spectrumWaterfall",
      "name": "Spectrum with 3D waterfall",
      "parameters": {
        "layout": "Waterfall above the spectrum",
        "live": true,
        "marker": -1,
        "maskLevel": -9
      },
      "data": {
        "kind": "sample",
        "sample": "noisyCarriers",
        "count": 1500,
        "options": {}
      }
    }
  ],
  "modifiers": [],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,bn=`{
  "version": 1,
  "title": "Countries by distance from the equator",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "",
      "minimum": -2.7066299836960743,
      "maximum": 2.7066299836960743,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": true,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.3099478794260733,
      "maximum": 1.3099478794260733,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": true,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "geoMap",
      "name": "",
      "parameters": {
        "colors": "Distance from the equator"
      },
      "data": {
        "kind": "sample",
        "sample": "world",
        "count": 1,
        "options": {}
      }
    },
    {
      "type": "scatter",
      "name": "Capitals",
      "parameters": {
        "color": "#E63C3C",
        "size": 7
      },
      "data": {
        "kind": "sample",
        "sample": "capitals",
        "count": 20,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "zoompan",
      "parameters": {}
    },
    {
      "type": "rubberband",
      "parameters": {}
    },
    {
      "type": "tooltip",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,xn=`{
  "version": 1,
  "title": "ZoomPreview",
  "xDown": false,
  "xAxes": [
    {
      "id": "x",
      "kind": "numeric",
      "title": "Time",
      "minimum": 0,
      "maximum": 10,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "yAxes": [
    {
      "id": "y",
      "kind": "numeric",
      "title": "",
      "minimum": -1.5,
      "maximum": 1.5,
      "isInverted": false,
      "isOpposite": false,
      "skipsWeekends": false,
      "categories": "",
      "crossesZero": false,
      "breaks": "",
      "pane": 0,
      "paneWeight": 1,
      "isHidden": false,
      "logBase": 10,
      "nonPositive": "Hide",
      "labelRotation": 0,
      "isAutoRange": false
    }
  ],
  "series": [
    {
      "type": "line",
      "name": "",
      "parameters": {
        "color": "#50AAF0",
        "thickness": 2
      },
      "data": {
        "kind": "sample",
        "sample": "wave13",
        "count": 240,
        "options": {}
      }
    }
  ],
  "modifiers": [
    {
      "type": "rubberband",
      "parameters": {}
    }
  ],
  "exportMenu": false,
  "overview": false,
  "annotations": [],
  "scene": {}
}
`,Sn=JSON.parse(`[{"page":"Live-Chart (interaktiv)","file":"pages/live-chart-interaktiv.chart.json"},{"page":"Line","file":"pages/line.chart.json"},{"page":"Step line","file":"pages/step-line.chart.json"},{"page":"Spline","file":"pages/spline.chart.json"},{"page":"Scatter","file":"pages/scatter.chart.json"},{"page":"Bubble","file":"pages/bubble.chart.json"},{"page":"Area","file":"pages/area.chart.json"},{"page":"Stacked area","file":"pages/stacked-area.chart.json"},{"page":"Band","file":"pages/band.chart.json"},{"page":"Bars","file":"pages/bars.chart.json"},{"page":"Stacked bars","file":"pages/stacked-bars.chart.json"},{"page":"Horizontal bars","file":"pages/horizontal-bars.chart.json"},{"page":"Error bars","file":"pages/error-bars.chart.json"},{"page":"Stems","file":"pages/stems.chart.json"},{"page":"Histogram","file":"pages/histogram.chart.json"},{"page":"Box plot","file":"pages/box-plot.chart.json"},{"page":"Violin","file":"pages/violin.chart.json"},{"page":"Categories","file":"pages/categories.chart.json"},{"page":"Scale break","file":"pages/scale-break.chart.json"},{"page":"Last value at the axis","file":"pages/last-value-at-the-axis.chart.json"},{"page":"Several legends","file":"pages/several-legends.chart.json"},{"page":"Own theme","file":"pages/own-theme.chart.json"},{"page":"Axes in the origin","file":"pages/axes-in-the-origin.chart.json"},{"page":"Depth profile","file":"pages/depth-profile.chart.json"},{"page":"Polygons","file":"pages/polygons.chart.json"},{"page":"10 000 polygons","file":"pages/10-000-polygons.chart.json"},{"page":"Heatmap in an area","file":"pages/heatmap-in-an-area.chart.json"},{"page":"Uneven heatmap 4096²","file":"pages/uneven-heatmap-4096.chart.json"},{"page":"Labelled contours","file":"pages/labelled-contours.chart.json"},{"page":"Polar","file":"pages/polar.chart.json"},{"page":"Antenna cut","file":"pages/antenna-cut.chart.json"},{"page":"Cut through a surface","file":"pages/cut-through-a-surface.chart.json"},{"page":"Radar","file":"pages/radar.chart.json"},{"page":"Pie","file":"pages/pie.chart.json"},{"page":"Donut","file":"pages/donut.chart.json"},{"page":"Candles","file":"pages/candles.chart.json"},{"page":"OHLC bars","file":"pages/ohlc-bars.chart.json"},{"page":"1 million candles","file":"pages/1-million-candles.chart.json"},{"page":"Large file","file":"pages/large-file.chart.json"},{"page":"Recording","file":"pages/recording.chart.json"},{"page":"Digital channels","file":"pages/digital-channels.chart.json"},{"page":"Scatter from a file","file":"pages/scatter-from-a-file.chart.json"},{"page":"Heatmap from a file","file":"pages/heatmap-from-a-file.chart.json"},{"page":"Candles without weekends","file":"pages/candles-without-weekends.chart.json"},{"page":"Market profile","file":"pages/market-profile.chart.json"},{"page":"Drawing tools","file":"pages/drawing-tools.chart.json"},{"page":"Gantt","file":"pages/gantt.chart.json"},{"page":"Gantt, 100 000 tasks","file":"pages/gantt-100-000-tasks.chart.json"},{"page":"Ternary","file":"pages/ternary.chart.json"},{"page":"Annotations","file":"pages/annotations.chart.json"},{"page":"LineBasic","file":"pages/line-basic.chart.json"},{"page":"LineStep","file":"pages/line-step.chart.json"},{"page":"LineGaps","file":"pages/line-gaps.chart.json"},{"page":"LineDash","file":"pages/line-dash.chart.json"},{"page":"AnnotationStyles","file":"pages/annotation-styles.chart.json"},{"page":"TextFonts","file":"pages/text-fonts.chart.json"},{"page":"ZoomPreview","file":"pages/zoom-preview.chart.json"},{"page":"LineFifoWrap","file":"pages/line-fifo-wrap.chart.json"},{"page":"Crosshair","file":"pages/crosshair.chart.json"},{"page":"CrosshairSnap","file":"pages/crosshair-snap.chart.json"},{"page":"Rollover","file":"pages/rollover.chart.json"},{"page":"MeasureCursors","file":"pages/measure-cursors.chart.json"},{"page":"Legend","file":"pages/legend.chart.json"},{"page":"Selection","file":"pages/selection.chart.json"},{"page":"BarsGrouped","file":"pages/bars-grouped.chart.json"},{"page":"BarsStacked","file":"pages/bars-stacked.chart.json"},{"page":"BarsPercent","file":"pages/bars-percent.chart.json"},{"page":"BarsHorizontal","file":"pages/bars-horizontal.chart.json"},{"page":"ErrorBars","file":"pages/error-bars-2.chart.json"},{"page":"Stem","file":"pages/stem.chart.json"},{"page":"GlowNeon","file":"pages/glow-neon.chart.json"},{"page":"ThemeHighContrast","file":"pages/theme-high-contrast.chart.json"},{"page":"ThemeNeon","file":"pages/theme-neon.chart.json"},{"page":"ThemePaper","file":"pages/theme-paper.chart.json"},{"page":"ThemeInstrument","file":"pages/theme-instrument.chart.json"},{"page":"ThemeSignal","file":"pages/theme-signal.chart.json"},{"page":"LastValue","file":"pages/last-value.chart.json"},{"page":"ValueLabels","file":"pages/value-labels.chart.json"},{"page":"CategoryThinning","file":"pages/category-thinning.chart.json"},{"page":"Contour","file":"pages/contour.chart.json"},{"page":"DonutLight","file":"pages/donut-light.chart.json"},{"page":"BoxViolin","file":"pages/box-violin.chart.json"},{"page":"OhlcLight","file":"pages/ohlc-light.chart.json"},{"page":"Drawings","file":"pages/drawings.chart.json"},{"page":"AreaStacked","file":"pages/area-stacked.chart.json"},{"page":"DrawingPatterns","file":"pages/drawing-patterns.chart.json"},{"page":"ThemeDark","file":"pages/theme-dark.chart.json"},{"page":"ThemeLight","file":"pages/theme-light.chart.json"},{"page":"CategoryAxis","file":"pages/category-axis.chart.json"},{"page":"Overview","file":"pages/overview.chart.json"},{"page":"GridBands","file":"pages/grid-bands.chart.json"},{"page":"CrosshairValues","file":"pages/crosshair-values.chart.json"},{"page":"CrosshairValuesTurned","file":"pages/crosshair-values-turned.chart.json"},{"page":"GanttCollapsedLight","file":"pages/gantt-collapsed-light.chart.json"},{"page":"MarketProfile","file":"pages/market-profile-2.chart.json"},{"page":"Smith","file":"pages/smith.chart.json"},{"page":"Smith (interaktiv)","file":"pages/smith-interaktiv.chart.json"},{"page":"ParallelCoordinates","file":"pages/parallel-coordinates.chart.json"},{"page":"Parallel (interaktiv)","file":"pages/parallel-interaktiv.chart.json"},{"page":"Gruppe (3 Charts)","file":"pages/gruppe-3-charts.chart.json"},{"page":"Raster (interaktiv)","file":"pages/raster-interaktiv.chart.json"},{"page":"GroupStacked","file":"pages/group-stacked.chart.json"},{"page":"Oszilloskop (interaktiv)","file":"pages/oszilloskop-interaktiv.chart.json"},{"page":"Oscilloscope","file":"pages/oscilloscope.chart.json"},{"page":"ColorGrade","file":"pages/color-grade.chart.json"},{"page":"Spektrum (interaktiv)","file":"pages/spektrum-interaktiv.chart.json"},{"page":"Spectrum","file":"pages/spectrum.chart.json"},{"page":"Network (interaktiv)","file":"pages/network-interaktiv.chart.json"},{"page":"Network","file":"pages/network.chart.json"},{"page":"Sweep monitor","file":"pages/sweep-monitor.chart.json"},{"page":"Stepping monitor","file":"pages/stepping-monitor.chart.json"},{"page":"Sweep","file":"pages/sweep.chart.json"},{"page":"Stepping","file":"pages/stepping.chart.json"},{"page":"ScatterMarkers","file":"pages/scatter-markers.chart.json"},{"page":"PointCloud50M","file":"pages/point-cloud50m.chart.json"},{"page":"Heatmap4k","file":"pages/heatmap4k.chart.json"},{"page":"HeatmapNonUniform","file":"pages/heatmap-non-uniform.chart.json"},{"page":"Spectrogram","file":"pages/spectrogram.chart.json"},{"page":"LogAxis","file":"pages/log-axis.chart.json"},{"page":"Gradients","file":"pages/gradients.chart.json"},{"page":"ScatterPerPointColor","file":"pages/scatter-per-point-color.chart.json"},{"page":"Logarithmic axis","file":"pages/logarithmic-axis.chart.json"},{"page":"ScaleBreak","file":"pages/scale-break-2.chart.json"},{"page":"CandlesWithoutWeekends","file":"pages/candles-without-weekends-2.chart.json"},{"page":"ContourLabels","file":"pages/contour-labels.chart.json"},{"page":"AxesInTheOrigin","file":"pages/axes-in-the-origin-2.chart.json"},{"page":"DepthProfile","file":"pages/depth-profile-2.chart.json"},{"page":"Legends","file":"pages/legends.chart.json"},{"page":"HeatmapInAnArea","file":"pages/heatmap-in-an-area-2.chart.json"},{"page":"Scatter of 3000 points","file":"pages/scatter-of-3000-points.chart.json"},{"page":"Scatter of 10 million points","file":"pages/scatter-of-10-million-points.chart.json"},{"page":"Columns","file":"pages/columns.chart.json"},{"page":"1 million columns","file":"pages/1-million-columns.chart.json"},{"page":"Pie 3D","file":"pages/pie-3d.chart.json"},{"page":"Donut 3D","file":"pages/donut-3d.chart.json"},{"page":"Bubbles","file":"pages/bubbles.chart.json"},{"page":"1 million bubbles","file":"pages/1-million-bubbles.chart.json"},{"page":"Antenna pattern","file":"pages/antenna-pattern.chart.json"},{"page":"Map from measurements","file":"pages/map-from-measurements.chart.json"},{"page":"Height lines","file":"pages/height-lines.chart.json"},{"page":"Surface 4096 × 4096","file":"pages/surface-4096-4096.chart.json"},{"page":"Surface with light","file":"pages/surface-with-light.chart.json"},{"page":"Video recording","file":"pages/video-recording.chart.json"},{"page":"Cut planes","file":"pages/cut-planes.chart.json"},{"page":"One plane, all kinds","file":"pages/one-plane-all-kinds.chart.json"},{"page":"Planes and limits","file":"pages/planes-and-limits.chart.json"},{"page":"Axis box","file":"pages/axis-box.chart.json"},{"page":"Model with measuring points","file":"pages/model-with-measuring-points.chart.json"},{"page":"Model of 1 million triangles","file":"pages/model-of-1-million-triangles.chart.json"},{"page":"Volume slices 512³","file":"pages/volume-slices-512.chart.json"},{"page":"Through a volume 512³","file":"pages/through-a-volume-512.chart.json"},{"page":"Maximum projection 512³","file":"pages/maximum-projection-512.chart.json"},{"page":"Surface of equal value 512³","file":"pages/surface-of-equal-value-512.chart.json"},{"page":"Objects inside a volume","file":"pages/objects-inside-a-volume.chart.json"},{"page":"Cloud of 20 million points","file":"pages/cloud-of-20-million-points.chart.json"},{"page":"Cloud of 100 million points","file":"pages/cloud-of-100-million-points.chart.json"},{"page":"Cloud from a file","file":"pages/cloud-from-a-file.chart.json"},{"page":"Path of 200 000 points","file":"pages/path-of-200-000-points.chart.json"},{"page":"Path, live","file":"pages/path-live.chart.json"},{"page":"Cloud, live","file":"pages/cloud-live.chart.json"},{"page":"Waterfall, live","file":"pages/waterfall-live.chart.json"},{"page":"Cut, live","file":"pages/cut-live.chart.json"},{"page":"Medical image","file":"pages/medical-image.chart.json"},{"page":"Medical measurements","file":"pages/medical-measurements.chart.json"},{"page":"Medical MPR","file":"pages/medical-mpr.chart.json"},{"page":"Medical analysis","file":"pages/medical-analysis.chart.json"},{"page":"Medical CT and MRI","file":"pages/medical-ct-and-mri.chart.json"},{"page":"Medical oblique and curved","file":"pages/medical-oblique-and-curved.chart.json"},{"page":"MedicalAxial","file":"pages/medical-axial.chart.json"},{"page":"MedicalCoronal","file":"pages/medical-coronal.chart.json"},{"page":"MedicalSagittal","file":"pages/medical-sagittal.chart.json"},{"page":"MedicalMeasurements","file":"pages/medical-measurements-2.chart.json"},{"page":"MedicalAnalysisSlice","file":"pages/medical-analysis-slice.chart.json"},{"page":"MedicalProfile","file":"pages/medical-profile.chart.json"},{"page":"MedicalHistogram","file":"pages/medical-histogram.chart.json"},{"page":"MedicalThoraxAxial","file":"pages/medical-thorax-axial.chart.json"},{"page":"MedicalThoraxCoronal","file":"pages/medical-thorax-coronal.chart.json"},{"page":"MedicalReformatSlice","file":"pages/medical-reformat-slice.chart.json"},{"page":"MedicalOblique","file":"pages/medical-oblique.chart.json"},{"page":"MedicalCurved","file":"pages/medical-curved.chart.json"},{"page":"AnnotationSymbols","file":"pages/annotation-symbols.chart.json"},{"page":"World map","file":"pages/world-map.chart.json"},{"page":"Tile map","file":"pages/tile-map.chart.json"}]`),Cn=Object.assign({"../../../shared/configurator/pages/1-million-bubbles.chart.json":e,"../../../shared/configurator/pages/1-million-candles.chart.json":t,"../../../shared/configurator/pages/1-million-columns.chart.json":n,"../../../shared/configurator/pages/10-000-polygons.chart.json":r,"../../../shared/configurator/pages/annotation-styles.chart.json":i,"../../../shared/configurator/pages/annotation-symbols.chart.json":a,"../../../shared/configurator/pages/annotations.chart.json":o,"../../../shared/configurator/pages/antenna-cut.chart.json":s,"../../../shared/configurator/pages/antenna-pattern.chart.json":c,"../../../shared/configurator/pages/area-stacked.chart.json":l,"../../../shared/configurator/pages/area.chart.json":u,"../../../shared/configurator/pages/axes-in-the-origin-2.chart.json":d,"../../../shared/configurator/pages/axes-in-the-origin.chart.json":f,"../../../shared/configurator/pages/axis-box.chart.json":p,"../../../shared/configurator/pages/band.chart.json":m,"../../../shared/configurator/pages/bars-grouped.chart.json":h,"../../../shared/configurator/pages/bars-horizontal.chart.json":g,"../../../shared/configurator/pages/bars-percent.chart.json":_,"../../../shared/configurator/pages/bars-stacked.chart.json":v,"../../../shared/configurator/pages/bars.chart.json":y,"../../../shared/configurator/pages/box-plot.chart.json":b,"../../../shared/configurator/pages/box-violin.chart.json":x,"../../../shared/configurator/pages/bubble.chart.json":S,"../../../shared/configurator/pages/bubbles.chart.json":C,"../../../shared/configurator/pages/candles-without-weekends-2.chart.json":w,"../../../shared/configurator/pages/candles-without-weekends.chart.json":T,"../../../shared/configurator/pages/candles.chart.json":E,"../../../shared/configurator/pages/categories.chart.json":D,"../../../shared/configurator/pages/category-axis.chart.json":O,"../../../shared/configurator/pages/category-thinning.chart.json":k,"../../../shared/configurator/pages/cloud-from-a-file.chart.json":A,"../../../shared/configurator/pages/cloud-live.chart.json":j,"../../../shared/configurator/pages/cloud-of-100-million-points.chart.json":M,"../../../shared/configurator/pages/cloud-of-20-million-points.chart.json":N,"../../../shared/configurator/pages/color-grade.chart.json":P,"../../../shared/configurator/pages/columns.chart.json":F,"../../../shared/configurator/pages/contour-labels.chart.json":I,"../../../shared/configurator/pages/contour.chart.json":L,"../../../shared/configurator/pages/crosshair-snap.chart.json":R,"../../../shared/configurator/pages/crosshair-values-turned.chart.json":z,"../../../shared/configurator/pages/crosshair-values.chart.json":B,"../../../shared/configurator/pages/crosshair.chart.json":V,"../../../shared/configurator/pages/cut-live.chart.json":H,"../../../shared/configurator/pages/cut-planes.chart.json":U,"../../../shared/configurator/pages/cut-through-a-surface.chart.json":W,"../../../shared/configurator/pages/depth-profile-2.chart.json":G,"../../../shared/configurator/pages/depth-profile.chart.json":K,"../../../shared/configurator/pages/digital-channels.chart.json":q,"../../../shared/configurator/pages/donut-3d.chart.json":J,"../../../shared/configurator/pages/donut-light.chart.json":Y,"../../../shared/configurator/pages/donut.chart.json":X,"../../../shared/configurator/pages/drawing-patterns.chart.json":Z,"../../../shared/configurator/pages/drawing-tools.chart.json":Q,"../../../shared/configurator/pages/drawings.chart.json":$,"../../../shared/configurator/pages/error-bars-2.chart.json":ee,"../../../shared/configurator/pages/error-bars.chart.json":te,"../../../shared/configurator/pages/gantt-100-000-tasks.chart.json":ne,"../../../shared/configurator/pages/gantt-collapsed-light.chart.json":re,"../../../shared/configurator/pages/gantt.chart.json":ie,"../../../shared/configurator/pages/glow-neon.chart.json":ae,"../../../shared/configurator/pages/gradients.chart.json":oe,"../../../shared/configurator/pages/grid-bands.chart.json":se,"../../../shared/configurator/pages/group-stacked.chart.json":ce,"../../../shared/configurator/pages/gruppe-3-charts.chart.json":le,"../../../shared/configurator/pages/heatmap-from-a-file.chart.json":ue,"../../../shared/configurator/pages/heatmap-in-an-area-2.chart.json":de,"../../../shared/configurator/pages/heatmap-in-an-area.chart.json":fe,"../../../shared/configurator/pages/heatmap-non-uniform.chart.json":pe,"../../../shared/configurator/pages/heatmap4k.chart.json":me,"../../../shared/configurator/pages/height-lines.chart.json":he,"../../../shared/configurator/pages/histogram.chart.json":ge,"../../../shared/configurator/pages/horizontal-bars.chart.json":_e,"../../../shared/configurator/pages/labelled-contours.chart.json":ve,"../../../shared/configurator/pages/large-file.chart.json":ye,"../../../shared/configurator/pages/last-value-at-the-axis.chart.json":be,"../../../shared/configurator/pages/last-value.chart.json":xe,"../../../shared/configurator/pages/legend.chart.json":Se,"../../../shared/configurator/pages/legends.chart.json":Ce,"../../../shared/configurator/pages/line-basic.chart.json":we,"../../../shared/configurator/pages/line-dash.chart.json":Te,"../../../shared/configurator/pages/line-fifo-wrap.chart.json":Ee,"../../../shared/configurator/pages/line-gaps.chart.json":De,"../../../shared/configurator/pages/line-step.chart.json":Oe,"../../../shared/configurator/pages/line.chart.json":ke,"../../../shared/configurator/pages/live-chart-interaktiv.chart.json":Ae,"../../../shared/configurator/pages/log-axis.chart.json":je,"../../../shared/configurator/pages/logarithmic-axis.chart.json":Me,"../../../shared/configurator/pages/map-from-measurements.chart.json":Ne,"../../../shared/configurator/pages/market-profile-2.chart.json":Pe,"../../../shared/configurator/pages/market-profile.chart.json":Fe,"../../../shared/configurator/pages/maximum-projection-512.chart.json":Ie,"../../../shared/configurator/pages/measure-cursors.chart.json":Le,"../../../shared/configurator/pages/medical-analysis-slice.chart.json":Re,"../../../shared/configurator/pages/medical-analysis.chart.json":ze,"../../../shared/configurator/pages/medical-axial.chart.json":Be,"../../../shared/configurator/pages/medical-coronal.chart.json":Ve,"../../../shared/configurator/pages/medical-ct-and-mri.chart.json":He,"../../../shared/configurator/pages/medical-curved.chart.json":Ue,"../../../shared/configurator/pages/medical-histogram.chart.json":We,"../../../shared/configurator/pages/medical-image.chart.json":Ge,"../../../shared/configurator/pages/medical-measurements-2.chart.json":Ke,"../../../shared/configurator/pages/medical-measurements.chart.json":qe,"../../../shared/configurator/pages/medical-mpr.chart.json":Je,"../../../shared/configurator/pages/medical-oblique-and-curved.chart.json":Ye,"../../../shared/configurator/pages/medical-oblique.chart.json":Xe,"../../../shared/configurator/pages/medical-profile.chart.json":Ze,"../../../shared/configurator/pages/medical-reformat-slice.chart.json":Qe,"../../../shared/configurator/pages/medical-sagittal.chart.json":$e,"../../../shared/configurator/pages/medical-thorax-axial.chart.json":et,"../../../shared/configurator/pages/medical-thorax-coronal.chart.json":tt,"../../../shared/configurator/pages/model-of-1-million-triangles.chart.json":nt,"../../../shared/configurator/pages/model-with-measuring-points.chart.json":rt,"../../../shared/configurator/pages/network-interaktiv.chart.json":it,"../../../shared/configurator/pages/network.chart.json":at,"../../../shared/configurator/pages/objects-inside-a-volume.chart.json":ot,"../../../shared/configurator/pages/ohlc-bars.chart.json":st,"../../../shared/configurator/pages/ohlc-light.chart.json":ct,"../../../shared/configurator/pages/one-plane-all-kinds.chart.json":lt,"../../../shared/configurator/pages/oscilloscope.chart.json":ut,"../../../shared/configurator/pages/oszilloskop-interaktiv.chart.json":dt,"../../../shared/configurator/pages/overview.chart.json":ft,"../../../shared/configurator/pages/own-theme.chart.json":pt,"../../../shared/configurator/pages/parallel-coordinates.chart.json":mt,"../../../shared/configurator/pages/parallel-interaktiv.chart.json":ht,"../../../shared/configurator/pages/path-live.chart.json":gt,"../../../shared/configurator/pages/path-of-200-000-points.chart.json":_t,"../../../shared/configurator/pages/pie-3d.chart.json":vt,"../../../shared/configurator/pages/pie.chart.json":yt,"../../../shared/configurator/pages/planes-and-limits.chart.json":bt,"../../../shared/configurator/pages/point-cloud50m.chart.json":xt,"../../../shared/configurator/pages/polar.chart.json":St,"../../../shared/configurator/pages/polygons.chart.json":Ct,"../../../shared/configurator/pages/radar.chart.json":wt,"../../../shared/configurator/pages/raster-interaktiv.chart.json":Tt,"../../../shared/configurator/pages/recording.chart.json":Et,"../../../shared/configurator/pages/rollover.chart.json":Dt,"../../../shared/configurator/pages/scale-break-2.chart.json":Ot,"../../../shared/configurator/pages/scale-break.chart.json":kt,"../../../shared/configurator/pages/scatter-from-a-file.chart.json":At,"../../../shared/configurator/pages/scatter-markers.chart.json":jt,"../../../shared/configurator/pages/scatter-of-10-million-points.chart.json":Mt,"../../../shared/configurator/pages/scatter-of-3000-points.chart.json":Nt,"../../../shared/configurator/pages/scatter-per-point-color.chart.json":Pt,"../../../shared/configurator/pages/scatter.chart.json":Ft,"../../../shared/configurator/pages/selection.chart.json":It,"../../../shared/configurator/pages/several-legends.chart.json":Lt,"../../../shared/configurator/pages/smith-interaktiv.chart.json":Rt,"../../../shared/configurator/pages/smith.chart.json":zt,"../../../shared/configurator/pages/spectrogram.chart.json":Bt,"../../../shared/configurator/pages/spectrum.chart.json":Vt,"../../../shared/configurator/pages/spektrum-interaktiv.chart.json":Ht,"../../../shared/configurator/pages/spline.chart.json":Ut,"../../../shared/configurator/pages/stacked-area.chart.json":Wt,"../../../shared/configurator/pages/stacked-bars.chart.json":Gt,"../../../shared/configurator/pages/stem.chart.json":Kt,"../../../shared/configurator/pages/stems.chart.json":qt,"../../../shared/configurator/pages/step-line.chart.json":Jt,"../../../shared/configurator/pages/stepping-monitor.chart.json":Yt,"../../../shared/configurator/pages/stepping.chart.json":Xt,"../../../shared/configurator/pages/surface-4096-4096.chart.json":Zt,"../../../shared/configurator/pages/surface-of-equal-value-512.chart.json":Qt,"../../../shared/configurator/pages/surface-with-light.chart.json":$t,"../../../shared/configurator/pages/sweep-monitor.chart.json":en,"../../../shared/configurator/pages/sweep.chart.json":tn,"../../../shared/configurator/pages/ternary.chart.json":nn,"../../../shared/configurator/pages/text-fonts.chart.json":rn,"../../../shared/configurator/pages/theme-dark.chart.json":an,"../../../shared/configurator/pages/theme-high-contrast.chart.json":on,"../../../shared/configurator/pages/theme-instrument.chart.json":sn,"../../../shared/configurator/pages/theme-light.chart.json":cn,"../../../shared/configurator/pages/theme-neon.chart.json":ln,"../../../shared/configurator/pages/theme-paper.chart.json":un,"../../../shared/configurator/pages/theme-signal.chart.json":dn,"../../../shared/configurator/pages/through-a-volume-512.chart.json":fn,"../../../shared/configurator/pages/tile-map.chart.json":pn,"../../../shared/configurator/pages/uneven-heatmap-4096.chart.json":mn,"../../../shared/configurator/pages/value-labels.chart.json":hn,"../../../shared/configurator/pages/video-recording.chart.json":gn,"../../../shared/configurator/pages/violin.chart.json":_n,"../../../shared/configurator/pages/volume-slices-512.chart.json":vn,"../../../shared/configurator/pages/waterfall-live.chart.json":yn,"../../../shared/configurator/pages/world-map.chart.json":bn,"../../../shared/configurator/pages/zoom-preview.chart.json":xn}),wn={"Live-Chart (interaktiv)":`Live chart`,"Smith (interaktiv)":`Smith (interactive)`,"Parallel (interaktiv)":`Parallel (interactive)`,"Raster (interaktiv)":`Raster (interactive)`,"Oszilloskop (interaktiv)":`Oscilloscope (interactive)`,"Spektrum (interaktiv)":`Spectrum (interactive)`,"Network (interaktiv)":`Network (interactive)`},Tn=Sn.flatMap(e=>{let t=Cn[`../../../shared/configurator/${e.file}`],n=e.file.replace(/^pages\//u,``).replace(/\.chart\.json$/u,``);return t===void 0?[]:[{name:wn[e.page]??e.page,id:n,text:t}]});export{Tn as pages};