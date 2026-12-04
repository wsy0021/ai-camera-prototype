/* Review navigation only; state actions reuse existing prototype handlers. */
window.CameraReviewPages=[
  {
    "id": "launch",
    "name": "启动页",
    "url": "应用启动页_v0.1.html?preview=1",
    "chapter": 0,
    "groups": [
      {
        "name": "启动流程",
        "states": [
          {
            "name": "停留查看",
            "steps": [
              {
                "click": "#hold"
              }
            ]
          },
          {
            "name": "首次使用",
            "steps": [
              {
                "select": "#launch-mode",
                "value": "first"
              },
              {
                "click": "#play"
              }
            ]
          },
          {
            "name": "再次启动",
            "steps": [
              {
                "select": "#launch-mode",
                "value": "returning"
              },
              {
                "click": "#play"
              }
            ]
          }
        ],
        "heading": "启动与首次介绍"
      }
    ]
  },
  {
    "id": "intro",
    "name": "新人介绍",
    "url": "新人介绍页_v0.2.html",
    "chapter": 0,
    "groups": [
      {
        "name": "效果介绍",
        "states": [
          {
            "name": "介绍页"
          },
          {
            "name": "重新查看",
            "steps": [
              {
                "click": "#reset"
              }
            ]
          }
        ],
        "heading": "启动与首次介绍"
      }
    ]
  },
  {
    "id": "discover",
    "name": "Discover",
    "url": "1.0.0一级页面框架_v0.4.html?tab=discover",
    "chapter": 0,
    "groups": [
      {
        "name": "页面内容",
        "states": [
          {
            "name": "正常内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "normal"
              }
            ]
          },
          {
            "name": "首次加载中",
            "steps": [
              {
                "select": "#state-control",
                "value": "loading"
              }
            ]
          },
          {
            "name": "暂无内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "empty"
              }
            ]
          },
          {
            "name": "首次加载失败",
            "steps": [
              {
                "select": "#state-control",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "一级页面"
      },
      {
        "name": "刷新",
        "states": [
          {
            "name": "正常刷新",
            "steps": [
              {
                "click": "#refresh-control"
              }
            ]
          },
          {
            "name": "刷新失败，保留内容",
            "steps": [
              {
                "check": "#fail-refresh"
              },
              {
                "click": "#refresh-control"
              }
            ]
          }
        ],
        "heading": "返回与状态保留"
      },
      {
        "name": "活动与主题",
        "states": [
          {
            "name": "活动Banner"
          },
          {
            "name": "切换活动",
            "steps": [
              {
                "click": "[data-banner=\"1\"]"
              }
            ]
          },
          {
            "name": "查看主题列表",
            "steps": [
              {
                "click": "[data-collection]"
              }
            ]
          }
        ],
        "heading": "一级页面：浏览与分类"
      }
    ]
  },
  {
    "id": "photo",
    "name": "AI Photo",
    "url": "1.0.0一级页面框架_v0.4.html?tab=templates",
    "chapter": 0,
    "groups": [
      {
        "name": "页面内容",
        "states": [
          {
            "name": "正常内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "normal"
              }
            ]
          },
          {
            "name": "首次加载中",
            "steps": [
              {
                "select": "#state-control",
                "value": "loading"
              }
            ]
          },
          {
            "name": "暂无内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "empty"
              }
            ]
          },
          {
            "name": "首次加载失败",
            "steps": [
              {
                "select": "#state-control",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "一级页面：浏览与分类"
      },
      {
        "name": "刷新",
        "states": [
          {
            "name": "正常刷新",
            "steps": [
              {
                "click": "#refresh-control"
              }
            ]
          },
          {
            "name": "刷新失败，保留内容",
            "steps": [
              {
                "check": "#fail-refresh"
              },
              {
                "click": "#refresh-control"
              }
            ]
          }
        ],
        "heading": "返回与状态保留"
      },
      {
        "name": "分类与模板",
        "states": [
          {
            "name": "全部模板"
          },
          {
            "name": "切换分类",
            "steps": [
              {
                "click": "[data-category]:not([data-category=\"All\"])"
              }
            ]
          },
          {
            "name": "打开模板详情",
            "steps": [
              {
                "click": "[data-template]"
              }
            ]
          }
        ],
        "heading": "一级页面：浏览与分类"
      },
      {
        "name": "展示规范",
        "chapter": 1,
        "heading": "模板展示类型",
        "states": [
          {
            "name": "模板卡片与主题排列"
          }
        ]
      }
    ]
  },
  {
    "id": "video",
    "name": "AI Video",
    "url": "1.0.0一级页面框架_v0.4.html?tab=videos",
    "chapter": 0,
    "groups": [
      {
        "name": "页面内容",
        "states": [
          {
            "name": "正常内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "normal"
              }
            ]
          },
          {
            "name": "首次加载中",
            "steps": [
              {
                "select": "#state-control",
                "value": "loading"
              }
            ]
          },
          {
            "name": "暂无内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "empty"
              }
            ]
          },
          {
            "name": "首次加载失败",
            "steps": [
              {
                "select": "#state-control",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "一级页面：浏览与分类"
      },
      {
        "name": "刷新",
        "states": [
          {
            "name": "正常刷新",
            "steps": [
              {
                "click": "#refresh-control"
              }
            ]
          },
          {
            "name": "刷新失败，保留内容",
            "steps": [
              {
                "check": "#fail-refresh"
              },
              {
                "click": "#refresh-control"
              }
            ]
          }
        ],
        "heading": "返回与状态保留"
      },
      {
        "name": "分类与模板",
        "states": [
          {
            "name": "全部模板"
          },
          {
            "name": "切换分类",
            "steps": [
              {
                "click": "[data-category]:not([data-category=\"All\"])"
              }
            ]
          },
          {
            "name": "打开模板详情",
            "steps": [
              {
                "click": "[data-template]"
              }
            ]
          }
        ],
        "heading": "一级页面：浏览与分类"
      },
      {
        "name": "展示规范",
        "chapter": 1,
        "heading": "模板展示类型",
        "states": [
          {
            "name": "模板卡片与主题排列"
          }
        ]
      }
    ]
  },
  {
    "id": "collection",
    "name": "主题合集",
    "url": "主题合集页_v0.1.html",
    "chapter": 0,
    "groups": [
      {
        "name": "模板列表",
        "states": [
          {
            "name": "正常列表",
            "steps": [
              {
                "select": "#state",
                "value": "normal"
              }
            ]
          },
          {
            "name": "暂无模板",
            "steps": [
              {
                "select": "#state",
                "value": "empty"
              }
            ]
          },
          {
            "name": "加载失败",
            "steps": [
              {
                "select": "#state",
                "value": "error"
              }
            ]
          },
          {
            "name": "主题不存在",
            "url": "主题合集页_v0.1.html?collection=review-unavailable"
          }
        ],
        "heading": "主题二级列表"
      }
    ]
  },
  {
    "id": "detail-photo",
    "name": "照片模板详情",
    "url": "模板详情页_v0.2.html?style=golden-hour&group=golden-hour,dark-studio,city-film",
    "chapter": 0,
    "groups": [
      {
        "name": "模板浏览",
        "states": [
          {
            "name": "当前模板"
          },
          {
            "name": "下一模板",
            "steps": [
              {
                "click": "#next"
              }
            ]
          },
          {
            "name": "上一模板",
            "steps": [
              {
                "click": "#previous"
              }
            ]
          }
        ],
        "heading": "模板详情"
      },
      {
        "name": "收藏",
        "states": [
          {
            "name": "收藏／取消收藏",
            "steps": [
              {
                "click": ".style .favorite"
              }
            ]
          },
          {
            "name": "查看收藏",
            "steps": [
              {
                "click": ".preview-favorites"
              }
            ]
          }
        ],
        "heading": "详情功能与交互"
      },
      {
        "name": "使用模板",
        "states": [
          {
            "name": "进入照片准备",
            "steps": [
              {
                "click": ".style .primary"
              }
            ]
          }
        ],
        "heading": "模板详情"
      }
    ]
  },
  {
    "id": "detail-video",
    "name": "视频模板详情",
    "url": "视频模板详情页_v0.1.html?style=studio-glow&group=studio-glow,city-closeup",
    "chapter": 0,
    "groups": [
      {
        "name": "视频预览",
        "states": [
          {
            "name": "正常播放",
            "steps": [
              {
                "select": "#play-state",
                "value": "normal"
              }
            ]
          },
          {
            "name": "播放失败",
            "steps": [
              {
                "select": "#play-state",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "模板详情"
      },
      {
        "name": "模板切换",
        "states": [
          {
            "name": "下一模板",
            "steps": [
              {
                "click": "#next"
              }
            ]
          },
          {
            "name": "上一模板",
            "steps": [
              {
                "click": "#previous"
              }
            ]
          }
        ],
        "heading": "模板详情"
      },
      {
        "name": "使用模板",
        "states": [
          {
            "name": "进入照片准备",
            "steps": [
              {
                "click": ".primary"
              }
            ]
          }
        ],
        "heading": "模板详情"
      }
    ]
  },
  {
    "id": "guide",
    "name": "照片示例",
    "url": "照片准备页_v0.3.html?style=golden-hour&entry=create&requirementsDemo=selection",
    "chapter": 2,
    "groups": [
      {
        "name": "拍摄要求",
        "heading": "上传示例",
        "states": [
          {
            "name": "单人照片示例",
            "steps": [
              {
                "click": "#tips"
              }
            ]
          },
          {
            "name": "双人照片示例",
            "url": "照片准备页_v0.3.html?style=duo-portrait&entry=create&requirementsDemo=selection",
            "steps": [
              {
                "click": "#tips"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "selection-single",
    "name": "单图照片准备",
    "url": "照片准备页_v0.3.html?style=golden-hour&entry=create&requirementsDemo=selection",
    "chapter": 3,
    "groups": [
      {
        "name": "照片选择",
        "states": [
          {
            "name": "未选择照片"
          },
          {
            "name": "选择演示照片",
            "steps": [
              {
                "click": "#samples"
              }
            ]
          },
          {
            "name": "已选照片与裁剪",
            "steps": [
              {
                "sample": true
              }
            ]
          }
        ],
        "heading": "单图：选择"
      },
      {
        "name": "相册访问",
        "states": [
          {
            "name": "尚未授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "unknown"
              }
            ]
          },
          {
            "name": "部分照片授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "limited"
              }
            ]
          },
          {
            "name": "完整访问",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              }
            ]
          },
          {
            "name": "拒绝授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "denied"
              }
            ]
          }
        ],
        "heading": "相册授权",
        "chapter": 2
      },
      {
        "name": "相机访问",
        "states": [
          {
            "name": "尚未授权",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "unknown"
              }
            ]
          },
          {
            "name": "允许使用",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "granted"
              }
            ]
          },
          {
            "name": "拒绝授权",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "denied"
              }
            ]
          }
        ],
        "heading": "相册授权",
        "chapter": 2
      },
      {
        "name": "示例与首次选片",
        "states": [
          {
            "name": "首次选片流程",
            "steps": [
              {
                "click": "#replay-first-selection"
              }
            ]
          },
          {
            "name": "查看照片示例",
            "steps": [
              {
                "click": "#tips"
              }
            ]
          }
        ],
        "heading": "上传示例",
        "chapter": 2
      },
      {
        "name": "检查与提交",
        "states": [
          {
            "name": "裁剪需调整",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "crop"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "照片需更换",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "photo"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "内容不符合规范",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "policy"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "检查服务异常",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "network"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "提交失败",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "submit"
              },
              {
                "generate": true
              }
            ]
          }
        ],
        "heading": "检查结果与修正",
        "chapter": 4
      },
      {
        "name": "照片来源",
        "states": [
          {
            "name": "拍照",
            "steps": [
              {
                "click": "[data-source=\"camera\"]"
              }
            ]
          },
          {
            "name": "从设备选择",
            "steps": [
              {
                "click": "[data-source=\"album\"]"
              }
            ]
          },
          {
            "name": "最近使用",
            "steps": [
              {
                "click": "[data-library=\"0\"]"
              }
            ]
          },
          {
            "name": "相册浏览",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              }
            ]
          },
          {
            "name": "切换相册",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              },
              {
                "select": "#gallery-album",
                "value": "favorites"
              }
            ]
          }
        ],
        "heading": "图片来源与确认"
      },
      {
        "name": "裁剪与替换",
        "states": [
          {
            "name": "裁剪编辑",
            "steps": [
              {
                "sample": true
              },
              {
                "review": true
              }
            ]
          },
          {
            "name": "替换照片",
            "steps": [
              {
                "sample": true
              },
              {
                "review": true
              },
              {
                "click": "#change"
              }
            ]
          }
        ],
        "heading": "共用编辑：裁剪与载入"
      }
    ]
  },
  {
    "id": "selection-duo",
    "name": "双人照片准备",
    "url": "照片准备页_v0.3.html?style=duo-portrait&entry=create&requirementsDemo=selection",
    "chapter": 3,
    "groups": [
      {
        "name": "照片选择",
        "states": [
          {
            "name": "未选择照片"
          },
          {
            "name": "选择演示照片",
            "steps": [
              {
                "click": "#samples"
              }
            ]
          },
          {
            "name": "已选照片与裁剪",
            "steps": [
              {
                "sample": true
              }
            ]
          }
        ],
        "heading": "双人：选择"
      },
      {
        "name": "相册访问",
        "states": [
          {
            "name": "尚未授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "unknown"
              }
            ]
          },
          {
            "name": "部分照片授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "limited"
              }
            ]
          },
          {
            "name": "完整访问",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              }
            ]
          },
          {
            "name": "拒绝授权",
            "steps": [
              {
                "select": "#permission-state",
                "value": "denied"
              }
            ]
          }
        ],
        "heading": "相册授权",
        "chapter": 2
      },
      {
        "name": "相机访问",
        "states": [
          {
            "name": "尚未授权",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "unknown"
              }
            ]
          },
          {
            "name": "允许使用",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "granted"
              }
            ]
          },
          {
            "name": "拒绝授权",
            "steps": [
              {
                "select": "#camera-access-state",
                "value": "denied"
              }
            ]
          }
        ],
        "heading": "相册授权",
        "chapter": 2
      },
      {
        "name": "示例与首次选片",
        "states": [
          {
            "name": "首次选片流程",
            "steps": [
              {
                "click": "#replay-first-selection"
              }
            ]
          },
          {
            "name": "查看照片示例",
            "steps": [
              {
                "click": "#tips"
              }
            ]
          }
        ],
        "heading": "上传示例",
        "chapter": 2
      },
      {
        "name": "检查与提交",
        "states": [
          {
            "name": "裁剪需调整",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "crop"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "照片需更换",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "photo"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "内容不符合规范",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "policy"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "检查服务异常",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "network"
              },
              {
                "generate": true
              }
            ]
          },
          {
            "name": "提交失败",
            "steps": [
              {
                "sample": true
              },
              {
                "select": "#outcome",
                "value": "submit"
              },
              {
                "generate": true
              }
            ]
          }
        ],
        "heading": "检查结果与修正",
        "chapter": 4
      },
      {
        "name": "问题照片位置",
        "states": [
          {
            "name": "第一张",
            "steps": [
              {
                "select": "#issue-slot",
                "value": "0"
              }
            ]
          },
          {
            "name": "第二张",
            "steps": [
              {
                "select": "#issue-slot",
                "value": "1"
              }
            ]
          }
        ],
        "heading": "顺序、裁剪与提交"
      },
      {
        "name": "照片来源",
        "states": [
          {
            "name": "拍照",
            "steps": [
              {
                "click": "[data-source=\"camera\"]"
              }
            ]
          },
          {
            "name": "从设备选择",
            "steps": [
              {
                "click": "[data-source=\"album\"]"
              }
            ]
          },
          {
            "name": "最近使用",
            "steps": [
              {
                "click": "[data-library=\"0\"]"
              }
            ]
          },
          {
            "name": "相册浏览",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              }
            ]
          },
          {
            "name": "切换相册",
            "steps": [
              {
                "select": "#permission-state",
                "value": "full"
              },
              {
                "select": "#gallery-album",
                "value": "favorites"
              }
            ]
          }
        ],
        "heading": "图片来源与确认"
      },
      {
        "name": "裁剪与替换",
        "states": [
          {
            "name": "裁剪编辑",
            "steps": [
              {
                "sample": true
              },
              {
                "review": true
              }
            ]
          },
          {
            "name": "替换照片",
            "steps": [
              {
                "sample": true
              },
              {
                "review": true
              },
              {
                "click": "#change"
              }
            ]
          }
        ],
        "heading": "共用编辑：裁剪与载入"
      }
    ]
  },
  {
    "id": "waiting",
    "name": "生成等待",
    "url": "照片准备页_v0.3.html?style=golden-hour&requirementsDemo=generating",
    "chapter": 5,
    "groups": [
      {
        "name": "生成状态",
        "states": [
          {
            "name": "生成中",
            "steps": [
              {
                "select": "#waiting-state",
                "value": "generating"
              }
            ]
          },
          {
            "name": "生成失败",
            "steps": [
              {
                "select": "#waiting-state",
                "value": "failed"
              }
            ]
          },
          {
            "name": "处理超时",
            "steps": [
              {
                "select": "#waiting-state",
                "value": "timeout"
              }
            ]
          },
          {
            "name": "完成后进入结果",
            "steps": [
              {
                "select": "#waiting-state",
                "value": "completed"
              }
            ]
          }
        ],
        "heading": "留在编辑页等待"
      },
      {
        "name": "后台探索",
        "states": [
          {
            "name": "继续在后台生成",
            "steps": [
              {
                "click": "#background-wait"
              }
            ]
          }
        ],
        "heading": "后台探索与完成去向"
      }
    ]
  },
  {
    "id": "result-photo",
    "name": "照片结果",
    "url": "生成成功页_v0.1.html?task=review-directory-photo",
    "chapter": 6,
    "groups": [
      {
        "name": "作品查看",
        "states": [
          {
            "name": "完成结果"
          },
          {
            "name": "放大查看",
            "steps": [
              {
                "click": "#zoom"
              }
            ]
          }
        ],
        "heading": "查看图片与视频结果"
      },
      {
        "name": "保存作品",
        "states": [
          {
            "name": "保存成功提示",
            "steps": [
              {
                "click": "#save"
              }
            ]
          }
        ],
        "heading": "保存当前作品"
      },
      {
        "name": "后续操作",
        "states": [
          {
            "name": "再制作一次",
            "steps": [
              {
                "click": "#remake"
              }
            ]
          },
          {
            "name": "继续探索",
            "steps": [
              {
                "click": "#details"
              }
            ]
          }
        ],
        "heading": "再制作、探索与返回"
      }
    ],
    "seed": {
      "id": "review-directory-photo",
      "styleId": "golden-hour",
      "status": "completed",
      "mediaType": "photo"
    }
  },
  {
    "id": "result-video",
    "name": "视频结果",
    "url": "生成成功页_v0.1.html?task=review-directory-video",
    "chapter": 6,
    "groups": [
      {
        "name": "作品查看",
        "states": [
          {
            "name": "正常播放",
            "steps": [
              {
                "select": "#play-outcome",
                "value": "normal"
              }
            ]
          },
          {
            "name": "播放失败",
            "steps": [
              {
                "select": "#play-outcome",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "查看图片与视频结果"
      },
      {
        "name": "保存作品",
        "states": [
          {
            "name": "保存成功提示",
            "steps": [
              {
                "click": "#save"
              }
            ]
          }
        ],
        "heading": "保存当前作品"
      },
      {
        "name": "后续操作",
        "states": [
          {
            "name": "再制作一次",
            "steps": [
              {
                "click": "#remake"
              }
            ]
          },
          {
            "name": "继续探索",
            "steps": [
              {
                "click": "#details"
              }
            ]
          }
        ],
        "heading": "再制作、探索与返回"
      }
    ],
    "seed": {
      "id": "review-directory-video",
      "styleId": "studio-glow",
      "status": "completed",
      "mediaType": "video"
    }
  },
  {
    "id": "me",
    "name": "我的作品",
    "url": "1.0.0一级页面框架_v0.4.html?tab=me",
    "chapter": 7,
    "groups": [
      {
        "name": "作品列表",
        "states": [
          {
            "name": "正常内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "normal"
              }
            ]
          },
          {
            "name": "首次加载中",
            "steps": [
              {
                "select": "#state-control",
                "value": "loading"
              }
            ]
          },
          {
            "name": "暂无内容",
            "steps": [
              {
                "select": "#state-control",
                "value": "empty"
              }
            ]
          },
          {
            "name": "首次加载失败",
            "steps": [
              {
                "select": "#state-control",
                "value": "error"
              }
            ]
          }
        ],
        "heading": "任务列表与任务打开"
      },
      {
        "name": "作品类型",
        "states": [
          {
            "name": "照片作品"
          },
          {
            "name": "视频作品",
            "url": "1.0.0一级页面框架_v0.4.html?tab=me&type=video"
          }
        ],
        "heading": "任务列表与任务打开"
      },
      {
        "name": "任务状态",
        "states": [
          {
            "name": "生成中",
            "seeds": [
              {
                "id": "review-directory-list-generating",
                "styleId": "golden-hour",
                "status": "generating",
                "mediaType": "photo"
              }
            ]
          },
          {
            "name": "已完成",
            "seeds": [
              {
                "id": "review-directory-list-completed",
                "styleId": "golden-hour",
                "status": "completed",
                "mediaType": "photo"
              }
            ]
          },
          {
            "name": "生成失败",
            "seeds": [
              {
                "id": "review-directory-list-failed",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo"
              }
            ]
          },
          {
            "name": "处理超时",
            "seeds": [
              {
                "id": "review-directory-list-timeout",
                "styleId": "golden-hour",
                "status": "timeout",
                "mediaType": "photo"
              }
            ]
          }
        ],
        "heading": "状态、点击与恢复"
      }
    ]
  },
  {
    "id": "saved",
    "name": "收藏模板",
    "url": "1.0.0一级页面框架_v0.4.html?tab=me",
    "chapter": 7,
    "groups": [
      {
        "name": "收藏列表",
        "states": [
          {
            "name": "照片收藏",
            "steps": [
              {
                "click": "[data-action=\"saved\"]"
              }
            ]
          },
          {
            "name": "视频收藏",
            "steps": [
              {
                "click": "[data-action=\"saved\"]"
              },
              {
                "click": "[data-savedtype=\"video\"]"
              }
            ]
          }
        ],
        "heading": "收藏模板"
      }
    ]
  },
  {
    "id": "settings",
    "name": "设置",
    "url": "1.0.0一级页面框架_v0.4.html?tab=me&panel=settings",
    "chapter": 7,
    "groups": [
      {
        "name": "设置入口",
        "states": [
          {
            "name": "设置页面"
          }
        ],
        "heading": "设置与协议"
      },
      {
        "name": "支持与隐私",
        "heading": "设置与协议",
        "states": [
          {
            "name": "意见反馈",
            "steps": [
              {
                "click": "[data-route=\"feedback\"]"
              }
            ]
          },
          {
            "name": "权限管理",
            "steps": [
              {
                "click": "[data-route=\"permissions\"]"
              }
            ]
          },
          {
            "name": "数据清理确认",
            "steps": [
              {
                "click": "[data-route=\"privacy\"]"
              }
            ]
          }
        ]
      },
      {
        "name": "协议入口",
        "heading": "设置与协议",
        "states": [
          {
            "name": "服务条款（正文待补）",
            "steps": [
              {
                "click": "[data-route=\"terms\"]"
              }
            ]
          },
          {
            "name": "隐私政策（正文待补）",
            "steps": [
              {
                "click": "[data-route=\"privacy-policy\"]"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "feedback",
    "name": "意见反馈",
    "url": "反馈页_v0.1.html?source=settings",
    "chapter": 7,
    "groups": [
      {
        "name": "填写反馈",
        "states": [
          {
            "name": "待填写"
          },
          {
            "name": "已填写，可发送",
            "steps": [
              {
                "fill": "#message",
                "value": "Review example: please help with this creation."
              }
            ]
          },
          {
            "name": "邮箱格式错误",
            "steps": [
              {
                "fill": "#message",
                "value": "Review example"
              },
              {
                "fill": "#email",
                "value": "invalid-email"
              }
            ]
          }
        ],
        "heading": "反馈：填写"
      },
      {
        "name": "提交结果演示",
        "states": [
          {
            "name": "提交成功",
            "steps": [
              {
                "fill": "#message",
                "value": "Review example: please help with this creation."
              },
              {
                "select": "#outcome",
                "value": "success"
              },
              {
                "submit": "#form"
              }
            ]
          },
          {
            "name": "提交失败，保留内容",
            "steps": [
              {
                "fill": "#message",
                "value": "Review example: please help with this creation."
              },
              {
                "select": "#outcome",
                "value": "failure"
              },
              {
                "submit": "#form"
              }
            ]
          }
        ],
        "heading": "反馈：填写"
      }
    ]
  },
  {
    "id": "privacy",
    "name": "隐私与数据",
    "url": "隐私与数据页_v0.1.html",
    "chapter": 7,
    "groups": [
      {
        "name": "制作照片",
        "states": [
          {
            "name": "清理前确认",
            "steps": [
              {
                "click": "[data-clear=\"photos\"]"
              }
            ]
          },
          {
            "name": "取消清理",
            "steps": [
              {
                "click": "[data-clear=\"photos\"]"
              },
              {
                "click": "#cancel"
              }
            ]
          },
          {
            "name": "清理成功",
            "steps": [
              {
                "select": "#outcome",
                "value": "success"
              },
              {
                "click": "[data-clear=\"photos\"]"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "清理失败",
            "steps": [
              {
                "select": "#outcome",
                "value": "failure"
              },
              {
                "click": "[data-clear=\"photos\"]"
              },
              {
                "click": "#confirm"
              }
            ]
          }
        ],
        "heading": "数据管理"
      },
      {
        "name": "反馈草稿",
        "states": [
          {
            "name": "清理前确认",
            "steps": [
              {
                "click": "[data-clear=\"draft\"]"
              }
            ]
          },
          {
            "name": "取消清理",
            "steps": [
              {
                "click": "[data-clear=\"draft\"]"
              },
              {
                "click": "#cancel"
              }
            ]
          },
          {
            "name": "清理成功",
            "steps": [
              {
                "select": "#outcome",
                "value": "success"
              },
              {
                "click": "[data-clear=\"draft\"]"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "清理失败",
            "steps": [
              {
                "select": "#outcome",
                "value": "failure"
              },
              {
                "click": "[data-clear=\"draft\"]"
              },
              {
                "click": "#confirm"
              }
            ]
          }
        ],
        "heading": "数据管理"
      }
    ]
  },
  {
    "id": "permissions",
    "name": "权限管理",
    "url": "权限管理页_v0.1.html",
    "chapter": 7,
    "groups": [
      {
        "name": "权限概览",
        "states": [
          {
            "name": "当前授权状态"
          }
        ],
        "heading": "权限管理"
      },
      {
        "name": "相册权限",
        "states": [
          {
            "name": "尚未申请",
            "steps": [
              {
                "click": "[data-manage=\"photos\"]"
              },
              {
                "select": "#system-photos",
                "value": "unknown"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "拒绝访问",
            "steps": [
              {
                "click": "[data-manage=\"photos\"]"
              },
              {
                "select": "#system-photos",
                "value": "denied"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "部分照片",
            "steps": [
              {
                "click": "[data-manage=\"photos\"]"
              },
              {
                "select": "#system-photos",
                "value": "limited"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "全部照片",
            "steps": [
              {
                "click": "[data-manage=\"photos\"]"
              },
              {
                "select": "#system-photos",
                "value": "full"
              },
              {
                "click": "#confirm"
              }
            ]
          }
        ],
        "heading": "权限管理"
      },
      {
        "name": "相机权限",
        "states": [
          {
            "name": "尚未申请",
            "steps": [
              {
                "click": "[data-manage=\"camera\"]"
              },
              {
                "select": "#system-camera",
                "value": "unknown"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "拒绝访问",
            "steps": [
              {
                "click": "[data-manage=\"camera\"]"
              },
              {
                "select": "#system-camera",
                "value": "denied"
              },
              {
                "click": "#confirm"
              }
            ]
          },
          {
            "name": "允许使用",
            "steps": [
              {
                "click": "[data-manage=\"camera\"]"
              },
              {
                "select": "#system-camera",
                "value": "granted"
              },
              {
                "click": "#confirm"
              }
            ]
          }
        ],
        "heading": "权限管理"
      }
    ]
  },
  {
    "id": "mood",
    "name": "情绪探索",
    "url": "情绪盲盒页_v0.1.html",
    "chapter": 8,
    "groups": [
      {
        "name": "探索准备",
        "states": [
          {
            "name": "初始未选择"
          },
          {
            "name": "开始全新探索",
            "steps": [
              {
                "click": "#reset"
              }
            ]
          }
        ],
        "heading": "进入页面"
      },
      {
        "name": "检查与提交演示",
        "states": [
          {
            "name": "检查通过",
            "steps": [
              {
                "select": "#check-demo",
                "value": "normal"
              },
              {
                "moodSubmit": true
              }
            ],
            "seeds": [
              {
                "id": "review-directory-mood-0",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-0",
            "url": "情绪盲盒页_v0.1.html?retryTask=review-directory-mood-0"
          },
          {
            "name": "照片检查不通过",
            "steps": [
              {
                "select": "#check-demo",
                "value": "check-failed"
              },
              {
                "moodSubmit": true
              }
            ],
            "seeds": [
              {
                "id": "review-directory-mood-1",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-1",
            "url": "情绪盲盒页_v0.1.html?retryTask=review-directory-mood-1"
          },
          {
            "name": "无可用模板",
            "steps": [
              {
                "select": "#check-demo",
                "value": "empty"
              },
              {
                "moodSubmit": true
              }
            ],
            "seeds": [
              {
                "id": "review-directory-mood-2",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-2",
            "url": "情绪盲盒页_v0.1.html?retryTask=review-directory-mood-2"
          },
          {
            "name": "生成失败",
            "steps": [
              {
                "select": "#check-demo",
                "value": "failed"
              },
              {
                "moodSubmit": true
              }
            ],
            "seeds": [
              {
                "id": "review-directory-mood-3",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-3",
            "url": "情绪盲盒页_v0.1.html?retryTask=review-directory-mood-3"
          }
        ],
        "heading": "检查与提交"
      },
      {
        "name": "任务结果",
        "states": [
          {
            "name": "生成中",
            "url": "情绪盲盒页_v0.1.html?task=review-directory-mood-generating",
            "seeds": [
              {
                "id": "review-directory-mood-generating",
                "styleId": "golden-hour",
                "status": "generating",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-generating"
          },
          {
            "name": "处理超时",
            "url": "情绪盲盒页_v0.1.html?task=review-directory-mood-timeout",
            "seeds": [
              {
                "id": "review-directory-mood-timeout",
                "styleId": "golden-hour",
                "status": "timeout",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-timeout"
          },
          {
            "name": "生成失败，可重试",
            "url": "情绪盲盒页_v0.1.html?task=review-directory-mood-failed",
            "seeds": [
              {
                "id": "review-directory-mood-failed",
                "styleId": "golden-hour",
                "status": "failed",
                "mediaType": "photo",
                "mood": {
                  "index": 0,
                  "label": "Slow down"
                }
              }
            ],
            "recover": "review-directory-mood-failed"
          }
        ],
        "heading": "生成、离开与失败恢复"
      }
    ]
  }
];
