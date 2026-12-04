export const crud=(M,{own=true}={})=>{
  const scope=(req)=>own&&req.user.role!=='admin'?{user:req.user.id}:{};
  return{
    list:async(req,res)=>res.json(await M.find(scope(req)).sort('-createdAt')),
    create:async(req,res)=>res.status(201).json(await M.create({...req.body,user:req.user.id})),
    update:async(req,res)=>res.json(await M.findOneAndUpdate({_id:req.params.id,...scope(req)},req.body,{new:true})),
    remove:async(req,res)=>{await M.findOneAndDelete({_id:req.params.id,...scope(req)});res.json({ok:true});}
  };
};
