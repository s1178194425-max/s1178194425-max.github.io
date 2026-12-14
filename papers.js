// Display groups: submitted, published, collaborative. The group is independent of publication status.
const papers = [
  {
    code: "JEPG", group: "collaborative", figure: 1,
    captionZh: "六项抑制控制任务的实验流程及传统指标的心理测量特性",
    captionHant: "六項抑制控制作業的實驗流程及傳統指標的心理測量特性",
    captionEn: "Six inhibitory control tasks and the psychometric properties of traditional indices",
    title: "Processes that separate tasks need not separate people: A process-level account of weak cross-task correlations in inhibitory control",
    authors: "Zhang, T., Shi, H., Wei, W., Li, Y., Li, H., & Zhao, X.",
    journal: "Journal of Experimental Psychology: General", issue: "",
    year: "in press", accepted: "2026-12-04", equal: true,
    zh: "我负责六项抑制控制任务的行为测试、数据整理与核验，并和合作者共同审阅、修订论文。",
    hant: "我負責六項抑制控制作業的行為測試、資料整理與核驗，並和合作者共同審閱、修訂論文。",
    en: "I led behavioural testing, data curation and validation for six inhibitory control tasks. I reviewed and revised the manuscript with my co-authors."
  },
  {
    code: "JAD", group: "published", figure: 1,
    captionZh: "生成式 AI 使用模式的识别及不同模式下的心理健康指标",
    captionHant: "生成式 AI 使用模式的識別及不同模式下的心理健康指標",
    captionEn: "Latent profiles of generative AI use and mental health outcomes",
    title: "Latent profiles of generative artificial intelligence use among Chinese college students: Associations with depression and anxiety",
    authors: "Shi, H., Zhang, T., Wang, Z., Yang, X., Shao, Z., & Ma, X.",
    journal: "Journal of Affective Disorders", issue: ", 415, 122428",
    year: "2026", doi: "10.1016/j.jad.2026.122428", equal: true,
    zh: "我与合作者共同设计问卷，负责潜在剖面分析，比较不同使用模式下的抑郁和焦虑得分。我还训练了随机森林分类器，用嵌套交叉验证评估模型，用 SHAP 解释各预测变量的贡献，并参与论文起草和修订。",
    hant: "我與合作者共同設計問卷，負責潛在剖面分析，比較不同使用模式下的憂鬱和焦慮得分。我還訓練了隨機森林分類器，用巢狀交叉驗證評估模型，用 SHAP 解釋各預測變項的貢獻，並參與論文起草和修訂。",
    en: "I co-designed the survey, conducted the latent profile analysis and compared depression and anxiety scores across profiles. I trained random forest classifiers, evaluated them with nested cross-validation and used SHAP to interpret individual predictors. I also drafted and revised the manuscript."
  },
  {
    code: "TP", group: "collaborative", figure: 3,
    captionZh: "分层漂移扩散模型参数估计、参数分解与诊断分类",
    captionHant: "分層漂移擴散模型參數估計、參數分解與診斷分類",
    captionEn: "Hierarchical drift-diffusion model estimates, parameter decomposition and diagnostic classification",
    title: "Shared and disorder-specific computational mechanisms of interference and response inhibition in schizophrenia and major depressive disorder",
    authors: "Zhang, T., Wang, S., Shi, H., Li, J., Yang, X., Jiao, J., Huo, X., & Zhao, X.",
    journal: "Translational Psychiatry", issue: ", 16, 590",
    year: "2026", doi: "10.1038/s41398-026-04345-3",
    zh: "我协助实施 Stroop 和 Go/No-Go 任务，整理精神分裂症患者、抑郁症患者和健康对照者在每次试验中的反应时与正误记录。",
    hant: "我協助實施 Stroop 和 Go/No-Go 作業，整理精神分裂症患者、憂鬱症患者和健康對照者在每次試驗中的反應時與正誤紀錄。",
    en: "I helped administer the Stroop and Go/No-Go tasks. I curated trial-level response times and accuracy records for people with schizophrenia, people with major depression and healthy controls."
  },
  {
    code: "BLC", group: "collaborative", figure: 3,
    captionZh: "言语和空间 Stroop 任务的分层贝叶斯漂移扩散模型参数估计",
    captionHant: "言語和空間 Stroop 作業的分層貝氏漂移擴散模型參數估計",
    captionEn: "Hierarchical Bayesian drift-diffusion parameter estimates for verbal and spatial Stroop tasks",
    title: "Domain-dependent mechanisms of L2 proficiency in interference suppression: A drift-diffusion analysis of verbal and spatial Stroop in Chinese–English bilinguals",
    authors: "Wang, L., Chu, R., Zhang, T., Li, H., Shi, H., & Wang, Z.",
    journal: "Bilingualism: Language and Cognition", issue: "",
    year: "2026", doi: "10.1017/S1366728926101965",
    zh: "我负责言语和空间 Stroop 任务的分层漂移扩散模型分析，联合拟合反应时与正确率，比较不同二语水平组的漂移率、决策阈限和非决策时间。",
    hant: "我負責言語和空間 Stroop 作業的分層漂移擴散模型分析，聯合配適反應時與正確率，比較不同第二語言程度組的漂移率、決策閾值和非決策時間。",
    en: "I led the hierarchical drift-diffusion analysis of the verbal and spatial Stroop tasks. I jointly modelled response times and accuracy and compared drift rates, decision thresholds and non-decision times across second-language proficiency groups."
  }
];
