// 论文数据：每个 { ... } 是一篇独立的工作。新增时复制一整条即可。
// selected: true  -> 首页 Selected Publications 和完整列表均显示。
// selected: false -> 只在完整列表显示。
// 按 year 自动从新到旧排列；同一年按此文件中的先后顺序排列。
// authors 中 Yiyao Ma 自动加粗；共同一作用 *，通讯作者用 †。
// links 可自由添加 Paper / Project / Code / Video；没有的链接直接省略。
// id 必须唯一；image 填项目内的图片路径。

const PUBLICATIONS = [
  // corl26 — 2026
  {
    "id": "corl26",
    "title": "Equivariant Visual-Tactile Diffusion Policy for Contact-Rich Manipulation",
    "authors": "Lik-Hang Wong, Yiyao Ma, Xiu-Shen Wei, Zelong Tan, Zhuheng Song, Dongsheng Xie, Kai Chen, Qi Dou.",
    "venue": "Conference on Robot Learning (CoRL), 2026.",
    "year": 2026,
    "image": "images/papers/corl26.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://vista-paper.github.io/"
      },
      {
        "label": "Project",
        "url": "https://vista-paper.github.io/"
      }
    ]
  },

  // icml26 — 2026
  {
    "id": "icml26",
    "title": "Geometry-Guided Modeling of Foundation Features Enables Generalizable Object Shape Deformation Learning",
    "authors": "Yiyao Ma, Kai Chen, Zhongxiang Zhou, Zhuheng Song, Dongsheng Xie, Zelong Tan, Rong Xiong, Qi Dou.",
    "venue": "International Conference on Machine Learning (ICML), 2026.",
    "year": 2026,
    "image": "images/papers/icml26.jpg",
    "selected": true,
    "links": [
      {
        "label": "Paper",
        "url": "https://arxiv.org/abs/2605.29661"
      },
      {
        "label": "Project",
        "url": "https://godeform.github.io/"
      }
    ]
  },

  // sr26 — 2026
  {
    "id": "sr26",
    "title": "A Retrieval-augmented Framework Enabling VLM Spatial Awareness for Object-centric Robot Manipulation",
    "authors": "Kai Chen, Chengkun Li, Chang Tu, Jiahui Pan, Yiyao Ma, Wei Chen, Zhongxiang Zhou, Xuecheng Xu, Stephen James, Chi-Wing Fu, Rong Xiong, Pieter Abbeel, Yun-Hui Liu, Qi Dou.",
    "venue": "Science Robotics, 2026.",
    "year": 2026,
    "image": "images/papers/sr26.jpg",
    "selected": true,
    "links": [
      {
        "label": "Paper",
        "url": "https://www.science.org/doi/10.1126/scirobotics.aea2092"
      },
      {
        "label": "Project",
        "url": "https://github.com/RetrievalManip/Retrieval-augmented-Manipulation"
      }
    ]
  },

  // iclr26 — 2026
  {
    "id": "iclr26",
    "title": "On Robustness of Vision-Language-Action Model against Multi-Modal Perturbations",
    "authors": "Jianing Guo, Zhenhong Wu, Chang Tu, Yiyao Ma, Xiangqi Kong, Zhiqian Liu, Jiaming Ji, Shuning Zhang, Yuanpei Chen, Kai Chen, Qi Dou, Yaodong Yang, Xianglong Liu, Huijie Zhao, Weifeng Lv, Simin Li.",
    "venue": "International Conference on Learning Representations (ICLR), 2026.",
    "year": 2026,
    "image": "images/papers/iclr26.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://arxiv.org/abs/2510.00037"
      },
      {
        "label": "Project",
        "url": "https://github.com/gakakulicc/RobustVLA"
      }
    ]
  },

  // tro26 — 2026
  {
    "id": "tro26",
    "title": "Real-time Monocular 2D and 3D Perception of Endoluminal Scenes for Controlling Flexible Robotic Endoscopic Instruments",
    "authors": "Ruofeng Wei, Kai Chen, Yui-Lun Ng, Yiyao Ma, Justin Di-Lang Ho, Hon-Sing Tong, Xiaomei Wang, Jing Dai, Ka-Wai Kwok, Qi Dou.",
    "venue": "IEEE Transactions on Robotics (T-RO), 2026.",
    "year": 2026,
    "image": "images/papers/tro26.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11429531"
      }
    ]
  },

  // IJCARS — 2026
  {
    "id": "ijcars26",
    "title": "Enhanced Distance Perception in Automated Robotic Endoscopy through Scale-aware Monocular Depth Estimation",
    "authors": "Ruofeng Wei, Kai Chen, Yiyao Ma, Bin Li, Yun-Hui Liu, Qi Dou.",
    "venue": "International Journal of Computer Assisted Radiology and Surgery (IJCARS), 2026.",
    "award": "IJCARS-MICCAI 2024 Best Paper Award",
    "year": 2026,
    "image": "images/papers/ijcars26.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://link.springer.com/article/10.1007/s11548-026-03591-6"
      }
    ]
  },

  // neurips25 — 2025
  {
    "id": "neurips25",
    "title": "Contact Map Transfer with Conditional Diffusion Model for Generalizable Dexterous Grasp Generation",
    "authors": "Yiyao Ma, Kai Chen†, Kexin Zheng, Qi Dou.",
    "venue": "Conference on Neural Information Processing Systems (NeurIPS), 2025.",
    "year": 2025,
    "image": "images/papers/neurips25.jpg",
    "selected": true,
    "links": [
      {
        "label": "Paper",
        "url": "https://arxiv.org/pdf/2511.01276"
      },
      {
        "label": "Project",
        "url": "https://cmtdiffusion.github.io/"
      }
    ]
  },

  // iros25 — 2025
  {
    "id": "iros25",
    "title": "ColaDex: Contact-guided Optimization and VLM-assisted Selection for Task-oriented Dexterous Grasp Generation",
    "authors": "Yiyao Ma, Kai Chen, Xuecheng Xu, Zhongxiang Zhou, Liang Xie, Rong Xiong†, Qi Dou†.",
    "venue": "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2025.",
    "year": 2025,
    "image": "images/papers/iros25.jpg",
    "selected": true,
    "links": [
      {
        "label": "Paper",
        "url": "https://ieeexplore.ieee.org/document/11246998"
      }
    ]
  },

  // pnas25 — 2025
  {
    "id": "pnas25",
    "title": "Connectional axis of individual functional variability: Patterns, structural correlates, and relevance for development and cognition",
    "authors": "Hang Yang, Guowei Wu, Yaoxin Li, Xiaoyu Xu, Jing Cong, Haoshu Xu, Yiyao Ma, Yang Li, Runsen Chen, Adam Pines, Ting Xu, Valerie J. Sydnor, Theodore D. Satterthwaite, and Zaixu Cui.",
    "venue": "Proceedings of the National Academy of Sciences of the United States of America (PNAS), 2025.",
    "year": 2025,
    "image": "images/papers/pnas25.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://www.pnas.org/doi/10.1073/pnas.2420228122"
      }
    ]
  },

  // eccv24 — 2024
  {
    "id": "eccv24",
    "title": "Shape-guided Configuration-aware Learning for Endoscopic-image-based Pose Estimation of Flexible Robotic Instruments",
    "authors": "Yiyao Ma*, Kai Chen*, Hon-Sing Tong, Ruofeng Wei, Yui-Lun Ng, Ka-Wai Kwok†, Qi Dou†.",
    "venue": "European Conference on Computer Vision (ECCV), 2024.",
    "year": 2024,
    "image": "images/papers/eccv24.jpg",
    "selected": true,
    "links": [
      {
        "label": "Paper",
        "url": "https://link.springer.com/chapter/10.1007/978-3-031-72670-5_15"
      },
      {
        "label": "Project",
        "url": "https://poseflex.github.io/"
      }
    ]
  },

  // neurips24 — 2024
  {
    "id": "neurips24",
    "title": "Vision Foundation Model Enables Generalizable Object Pose Estimation",
    "authors": "Kai Chen, Yiyao Ma, Xingyu Lin, Stephen James, Jianshu Zhou, Yun-Hui Liu, Pieter Abbeel, Qi Dou.",
    "venue": "Conference on Neural Information Processing Systems (NeurIPS), 2024.",
    "year": 2024,
    "image": "images/papers/neurips24.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://vfm-6d.github.io/"
      },
      {
        "label": "Project",
        "url": "https://vfm-6d.github.io/"
      }
    ]
  },

  // miccai24 — 2024
  {
    "id": "miccai24",
    "title": "Enhanced Scale-aware Depth Estimation for Monocular Endoscopic Scenes with Geometric Modeling",
    "authors": "Ruofeng Wei, Bin Li, Kai Chen, Yiyao Ma, Yunhui Liu, Qi Dou.",
    "venue": "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI), 2024.",
    "award": "Best Paper Runner-up",
    "year": 2024,
    "image": "images/papers/miccai24.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://link.springer.com/chapter/10.1007/978-3-031-72089-5_25"
      }
    ]
  },

  // bmc24 — 2024
  {
    "id": "bmc24",
    "title": "Hierarchical individual variation and socioeconomic impact on personalized functional network topography in children",
    "authors": "Shaoling Zhao, Haowen Su, Jing Cong, Xue Wen, Hang Yang, Peiyu Chen, Guowei Wu, Qingchen Fan, Yiyao Ma, Xiaoyu Xu, Chuanpeng Hu, Hongming Li, Arielle Keller, Adam Pines, Runsen Chen, and Zaixu Cui.",
    "venue": "BioMed Central Medicine (BMC Medicine), 2024.",
    "year": 2024,
    "image": "images/papers/bmc24.jpg",
    "selected": false,
    "links": [
      {
        "label": "Paper",
        "url": "https://link.springer.com/article/10.1186/s12916-024-03784-3"
      }
    ]
  }
];
