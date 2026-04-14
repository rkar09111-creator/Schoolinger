const { AuditLog } = require('../models/wellnessCoreModel');

exports.audit = (action, entity) => {
  return async (req, res, next) => {
    // Capture the original send method
    const originalSend = res.send;

    res.send = function(data) {
      res.send = originalSend;
      
      // Log the action if the response was successful
      if (res.statusCode >= 200 && res.statusCode < 300) {
        const parsedData = JSON.parse(data);
        
        AuditLog.create({
          actor: req.user?._id,
          actorRole: req.user?.role,
          action: action,
          entity: entity,
          entityId: parsedData.data?.id || parsedData.data?._id || req.params.id,
          after: parsedData.data || {},
          ipAddress: req.ip,
          userAgent: req.headers['user-agent']
        }).catch(err => console.error('Audit logging failed:', err));
      }

      return res.send(data);
    };

    next();
  };
};
